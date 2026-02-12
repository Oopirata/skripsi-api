import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import type { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";
import db from "../../../../infrastructure/database/db";
import { ERole } from "../../../../utils/enumRole";
import { ILampiran } from "../../../../utils/data";
import { Logger, WithAsyncLogging } from "../../../../utils/logger";



export class Ak006007Controller implements GenericSurat {
    

    key = "ak006";
    
    @WithAsyncLogging()
    public async handleCreate(
        uuid: string,
        options: {
            tipe_suratId?: string;
            information?: string;
            listLampiran?: string;
        },
        set: any,
        pengajuanController: PengajuanController
    ): Promise<any> {
        console.log(uuid);
        const mahasiswa = await pengajuanController.mahasiswaService.getByuuid(uuid);

        if (!mahasiswa) {
            return createResponse(404, "Mahasiswa tidak ada");
        }

        const data = {
            uuid_mahasiswa: mahasiswa.uuid,
            nim_mahasiswa: mahasiswa.nim || undefined,
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            ...options,
        };

        console.log(
            "Memulai proses otomatisasi untuk surat AK006 || AK007..."
        );

        // Gunakan transaction untuk memastikan konsistensi data
        const result = await db.$transaction(async (prisma) => {
            // 1. Buat SuratMasuk
            const suratMasukData = {
                uuid_mahasiswa: mahasiswa.uuid,
                nim_mahasiswa: mahasiswa.nim || undefined,
                status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
                ...options,
            };

            console.log("SURAT MASUK DATA:", suratMasukData);
            const suratMasuk = await pengajuanController.pengajuanService.create(
                suratMasukData
            );
            console.log(
                `--> Surat Masuk (ID: ${suratMasuk.id}) berhasil dibuat.`
            );

            // 2. Proses lampiran SEBELUM membuat surat keluar
            let lampiranCount = 0;
            if (options.listLampiran) {


                // new lampiran way to request (have label in it listLampiran is in JSON)
                try {
                    let lampirans = JSON.parse(options.listLampiran) as Array<ILampiran>;
                    Logger.Log(lampirans)
                    for (const lampiran of lampirans) {
                        await pengajuanController.lampiranService.createLampiranSuratMasuk(
                            suratMasuk.id,
                            lampiran.file,
                            lampiran.label
                        );
                    }
                } catch (e: unknown) {
                    // const urlArray: string[] = options.listLampiran.split(",");
                    // for (const url of urlArray) {
                    //     if (url.trim()) {
                    //         await pengajuanController.lampiranService.createLampiranSuratMasuk(
                    //             suratMasuk.id,
                    //             url.trim()
                    //         );
                    //         lampiranCount++;
                    //     }
                    // }
                    // console.log(
                    //     `--> ${lampiranCount} lampiran berhasil ditambahkan ke surat masuk.`
                    // );
                }
            }

            // 3. Cari pejabat penanda tangan
            console.log("--> Mencari pejabat penanda tangan...");
            const penandaTangan = (
                await pengajuanController.petugasService.getPetugasByRole(8)
            )[0];

            if (!penandaTangan) {
                throw new Error("Pejabat penanda tangan MTU tidak ditemukan.");
            }

            console.log(
                `--> Penanda tangan ditemukan: ${penandaTangan.name} (NIP: ${penandaTangan.Pegawai?.nip})`
            );

            // 4. Buat SuratKeluar yang terhubung
            const suratKeluarData = {
                surat_masuk_id: suratMasuk.id,
                ttd_id: penandaTangan.Pegawai!.nip,
                hal:
                    options.tipe_suratId === "ak006"
                        ? `Surat Pernyataan Masih Kuliah`
                        : `Surat Keterangan Mahasiswa`,
                tanggal_surat: new Date(),
                status:
                    Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
                nomor_surat: "",
                lampiran: "",
                tujuan_surat: "",
                isi_surat: "",
                tembusan: [],
                tipe_suratId:
                    options.tipe_suratId === "ak006" ? "ak006" : "ak007",
            };

            const suratKeluar = await pengajuanController.suratKeluarService.create(
                suratKeluarData
            );
            console.log(
                `--> Surat Keluar (ID: ${suratKeluar.id}) berhasil dibuat.`
            );

            // 5. COPY LAMPIRAN dari surat masuk ke surat keluar
            if (lampiranCount > 0) {
                const lampiranSuratMasuk = await prisma.lampiran.findMany({
                    where: {
                        id_surat: suratMasuk.id,
                    },
                });

                console.log(
                    `--> Ditemukan ${lampiranSuratMasuk.length} lampiran untuk di-copy.`
                );

                if (lampiranSuratMasuk.length > 0) {
                    const lampiranToCopy = lampiranSuratMasuk.map((lampiran) => ({
                        link_lampiran: lampiran.link_lampiran,
                        id_surat_keluar: suratKeluar.id,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    }));

                    await prisma.lampiran.createMany({
                        data: lampiranToCopy,
                    });

                    console.log(
                        `--> ${lampiranToCopy.length} lampiran berhasil di-copy ke surat keluar.`
                    );
                }
            }

            // 6. Cari Supervisor Akademik (role 2)
            const supervisor = (
                await pengajuanController.petugasService.getPetugasByRole(ERole.SUPERVISOR_AKADEMIK)
            )[0];

            if (!supervisor) {
                throw new Error("Supervisor Sumberdaya tidak ditemukan.");
            }

            console.log(
                `--> Meneruskan surat ke Supervisor: ${supervisor.name} (UUID: ${supervisor.uuid})`
            );

            // 7. Buat progress untuk kedua entitas
            await pengajuanController.progressService.create({
                idPengajuan: suratMasuk.id,
                role: ERole.SUPERVISOR_AKADEMIK,
                status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
                uuidTujuan: supervisor.uuid,
            });

            await pengajuanController.progressService.createProgresSuratKeluar({
                idPengajuan: suratKeluar.id,
                role: ERole.SUPERVISOR_AKADEMIK,
                status:
                    Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
                uuidTujuan: supervisor.uuid,
            });

            console.log(
                "--> Progress berhasil dibuat untuk Surat Masuk dan Surat Keluar."
            );

            // 8. Kirim notifikasi
            pengajuanController.notifyApproverByUuid(
                supervisor.uuid,
                {
                    subject:
                        options.tipe_suratId === "ak006"
                            ? `Ada surat menunggu verifikasi (AK006)`
                            : `Ada surat menunggu verifikasi (AK007)`,
                    html: `Dengan hormat, terdapat surat dari ${mahasiswa.user?.name || "Pemohon"
                        } yang menunggu persetujuan Bapak/Ibu selaku Supervisor Akademik. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                        }`,
                },
                suratMasuk.id
            ).catch(() => { });

            return suratMasuk;
        });

        set.status = 201;
        return createResponse(
            201,
            options.tipe_suratId === "ak006"
                ? "Pengajuan Surat AK006 berhasil dibuat dan diteruskan dengan lampiran"
                : "Pengajuan Surat AK007 berhasil dibuat dan diteruskan tanpa lampiran",
            result
        );
    }

    public async handleUpdate(uuid: string, idPengajuan: number, options: { tipe_suratId?: string; information?: string; listLampiran?: string; }, set: any, pengajuanController: PengajuanController): Promise<any> {
        throw new Error("Method not implemented.");
    }

}