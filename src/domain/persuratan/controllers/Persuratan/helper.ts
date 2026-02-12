import { Status } from "@prisma/client";
import db from "../../../../infrastructure/database/db";
import { PengajuanController } from "../pengajuan-surat-controller";
import { ERole } from "../../../../utils/enumRole";


async function processSuratAutomation(
  pengajuanController: PengajuanController,
  tipeSurat: "ak006" | "ak007",
  mahasiswa: any,
  options: any,
  set: any
) {
  console.log(`Memulai proses otomatisasi untuk surat ${tipeSurat.toUpperCase()}...`);

  return await db.$transaction(async (prisma) => {
    // Buat Surat Masuk
    const suratMasuk = await pengajuanController.pengajuanService.create({
      uuid_mahasiswa: mahasiswa.uuid,
      nim_mahasiswa: mahasiswa.nim || undefined,
      status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
      ...options,
    });
    console.log(`--> Surat Masuk (ID: ${suratMasuk.id}) berhasil dibuat.`);

    //  Tambah lampiran (jika ada)
    const lampiranUrls = options.listLampiran?.split(",").map((u: string) => u.trim()).filter(Boolean) || [];
    for (const url of lampiranUrls) {
      await pengajuanController.lampiranService.createLampiranSuratMasuk(suratMasuk.id, url);
    }
    if (lampiranUrls.length > 0)
      console.log(`--> ${lampiranUrls.length} lampiran berhasil ditambahkan ke surat masuk.`);

    //  Cari pejabat penanda tangan (role 8)
    const penandaTangan = (await pengajuanController.petugasService.getPetugasByRole(8))[0];
    if (!penandaTangan) throw new Error("Pejabat penanda tangan MTU tidak ditemukan.");

    //  Buat Surat Keluar
    const suratKeluar = await pengajuanController.suratKeluarService.create({
      surat_masuk_id: suratMasuk.id,
      ttd_id: penandaTangan.Pegawai!.nip,
      hal: tipeSurat === "ak006" ? "Surat Pernyataan Masih Kuliah" : "Surat Keterangan Mahasiswa",
      tanggal_surat: new Date(),
      status: Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
      nomor_surat: "",
      lampiran: "",
      tujuan_surat: "",
      isi_surat: "",
      tembusan: [],
      tipe_suratId: tipeSurat,
    });
    console.log(`--> Surat Keluar (ID: ${suratKeluar.id}) berhasil dibuat.`);

    //  Copy lampiran ke surat keluar
    if (lampiranUrls.length > 0) {
      const lampiranMasuk = await prisma.lampiran.findMany({
        where: { id_surat: suratMasuk.id },
      });

      if (lampiranMasuk.length > 0) {
        const lampiranToCopy = lampiranMasuk.map((lampiran) => ({
          link_lampiran: lampiran.link_lampiran,
          id_surat_keluar: suratKeluar.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }));

        await prisma.lampiran.createMany({ data: lampiranToCopy });
        console.log(`--> ${lampiranToCopy.length} lampiran berhasil di-copy ke surat keluar.`);
      }
    }

    //  Supervisor Akademik (role 2)
    const supervisor = (await pengajuanController.petugasService.getPetugasByRole(2))[0];
    if (!supervisor) throw new Error("Supervisor Akademik tidak ditemukan.");

    //  Buat progress untuk kedua surat
    await pengajuanController.progressService.create({
      idPengajuan: suratMasuk.id,
      role: ERole.SUPERVISOR_AKADEMIK,
      status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
      uuidTujuan: supervisor.uuid,
    });

    await pengajuanController.progressService.createProgresSuratKeluar({
      idPengajuan: suratKeluar.id,
      role: ERole.SUPERVISOR_AKADEMIK,
      status: Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
      uuidTujuan: supervisor.uuid,
    });

    //  Kirim notifikasi
    await pengajuanController.notifyApproverByUuid(
      supervisor.uuid,
      {
        subject:
          tipeSurat === "ak006"
            ? "Ada surat menunggu verifikasi (AK006)"
            : "Ada surat menunggu verifikasi ({})",
        html: `Dengan hormat, terdapat surat dari ${
          mahasiswa.user?.name || "Pemohon"
        } yang menunggu persetujuan Bapak/Ibu selaku Supervisor Akademik. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL}`,
      },
      suratMasuk.id
    ).catch(() => {});

    return suratMasuk;
  });
}