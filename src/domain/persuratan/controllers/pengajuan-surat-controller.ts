import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { ProgressService } from "../services/progress.service";
import { MahasiswaService } from "../services/mahasiswa-service";
// import { GCSUploadService } from "../services/s3-client-service";
import { MinioService } from "../services/minio-service";
import { LampiranService } from "../services/lampiran-service";
import { PetugasService } from "../services/petugas-service";
import { DisposisiService } from "../services/disposisi-service";
import { PembimbingMappingService } from "../services/pembimbing-mapping-service";
import { SuratKeluarService } from "../services/surat-keluar-service";
import db from "../../../infrastructure/database/db";
import crypto from "node:crypto";
import { MailService } from "../services/mail-service";
import { EmailLogService } from "../services/email-log-service";
import { Ak008Controller } from "./Persuratan/ak008-controller";
import { Ak009Controller } from "./Persuratan/ak009-controller";
import { Ak015Controller } from "./Persuratan/ak015-controller";
import { Ak006007Controller } from "./Persuratan/ak006007-controller";
import { MappingRole } from "../../../utils/mappingRoleUtils";
import { decrypt_surat_id } from "../../../utils/crypto-utils";
import { ERole } from "../../../utils/enumRole";
import { EMasterSurat } from "../../../utils/enumMasterSurat";
import { SRBController } from "./Persuratan/srb-controller";
import { SPPTAController } from "./Persuratan/sppta-controllers";
import { Logger, WithAsyncLogging } from "../../../utils/logger";

type SuratHandler = (
  uuid: string,
  options: {
    tipe_suratId?: string
    information?: string
    listLampiran?: string
  },
  set: any,
  parent: PengajuanController
) => Promise<any>;




export class PengajuanController {
  public pengajuanService: PengajuanService;
  public progressService: ProgressService;
  public mahasiswaService: MahasiswaService;
  // public s3Service: GCSUploadService;
  public minioService: MinioService;
  public lampiranService: LampiranService;
  public petugasService: PetugasService;
  public disposisiService: DisposisiService;
  public mappingService: PembimbingMappingService;
  public suratKeluarService: SuratKeluarService;
  public mailService: MailService;
  public emailLogService: EmailLogService;


  // refactor
  private ak008Controller = new Ak008Controller();
  private ak009Controller = new Ak009Controller();
  private ak015Controller = new Ak015Controller();
  private ak006007Controller = new Ak006007Controller();
  private SRBController = new SRBController();
  private SPPTAController = new SPPTAController();

  private controllerMap = {
    [EMasterSurat.AK015]: "ak015Controller",
    [EMasterSurat.AK008]: "ak008Controller",
    [EMasterSurat.SRB]: "SRBController",
    [EMasterSurat.SPPTA]: "SPPTAController",
    [EMasterSurat.AK006]: "ak006007Controller",
    [EMasterSurat.AK007]: "ak006007Controller",
  } as const;

  constructor(
    pengajuanService: PengajuanService,
    progressService: ProgressService,
    mahasiswaService: MahasiswaService,
    // s3Service: GCSUploadService,
    minioService: MinioService,
    lampiranService: LampiranService,
    petugasService: PetugasService,
    disposisiService: DisposisiService,
    mappingService: PembimbingMappingService,
    suratKeluarService: SuratKeluarService
  ) {
    this.pengajuanService = pengajuanService;
    this.progressService = progressService;
    this.mahasiswaService = mahasiswaService;
    // this.s3Service = s3Service;
    this.minioService = minioService;
    this.lampiranService = lampiranService;
    this.petugasService = petugasService;
    this.disposisiService = disposisiService;
    this.mappingService = mappingService;
    this.suratKeluarService = suratKeluarService;
    this.mailService = new MailService();
    this.emailLogService = new EmailLogService(db);
  }

  public async createPengajuanSurat(
    uuid: string,
    options: {
      tipe_suratId?: string;
      information?: string;
      listLampiran?: string;
    },
    set: any
  ) {
    try {
      const key = options.tipe_suratId?.toLowerCase();
      const controllerName = this.controllerMap[key as keyof typeof this.controllerMap];

      if (!controllerName) return createResponse(400, "Unknown surat type");

      return this[controllerName].handleCreate(uuid, options, set, this);

    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async updatePengajuanSurat(
    uuid: string,
    idPengajuan: number,
    options: {
      tipe_suratId?: string;
      information?: string;
      listLampiran?: string;
    },
    set: any
  ) {
    try {
      const result = await this.pengajuanService.update(idPengajuan, options);
      if (!result) {
        return createResponse(404, "Pengajuan Surat not found");
      }

      const mahasiswa = await this.mahasiswaService.getByuuid(uuid);
      if (mahasiswa) {
        if (options.tipe_suratId?.toLocaleLowerCase() === EMasterSurat.AK015) {

        } else if (options.tipe_suratId === EMasterSurat.AK008) {
          const admin = await this.petugasService.getPetugasByDepartemenAndRole(
            mahasiswa.id_prodi !== null ? mahasiswa.id_prodi.toString() : "",
            ERole.ADMIN_DEPARTEMEN
          );
          await this.pengajuanService.changeStatusById(
            result.id,
            Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN
          );
          await this.progressService.create({
            idPengajuan: parseInt(result.id),
            role: ERole.ADMIN_DEPARTEMEN,
            status: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
            uuidTujuan: admin?.uuid,
          });
          // Notifikasi ke Admin Departemen (Update) - non-blocking
          if (admin?.uuid) {
            this.notifyApproverByUuid(
              admin.uuid,
              {
                subject: `Ada surat menunggu verifikasi (AK8) [Update]`,
                html: `Dengan hormat, terdapat surat yang diperbarui dari ${mahasiswa.user?.name || "Pemohon"
                  }  yang menunggu persetujuan Bapak/Ibu selaku Admin Departemen. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                  }`,
              },
              parseInt(result.id)
            ).catch(() => { });
          }
          // create lampiran
          if (options.listLampiran) {
            await this.lampiranService.deleteLampiranBySuratMasuk(result.id);
            const urlArray: string[] = options.listLampiran.split(",");
            urlArray.forEach(async (url) => {
              await this.lampiranService.createLampiranSuratMasuk(
                result.id,
                url
              );
            });
          }

          set.status = 200;
          return createResponse(
            set.status,
            "Pengajuan Surat updated successfully",
            result
          );
        }
      }
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async uploadLampiran(body: any, set: any) {
    try {
      console.log(body);
      console.log("=== UPLOAD LAMPIRAN DEBUG ===");
      console.log("File received:", {
        name: body.file?.name,
        type: body.file?.type,
        size: body.file?.size,
      });

      const proposalUpload = await this.minioService.uploadFile(
        body.file,
        "lampiran/"
      );

      console.log("Upload result:", proposalUpload);
      console.log("Type of proposalUpload:", typeof proposalUpload);

      // Validasi result
      if (!proposalUpload) {
        console.error("proposalUpload is null/undefined");
        return createResponse(400, "Upload gagal - No result from Minio", "");
      }

      const data = {
        type: "file",
        filename: proposalUpload.nameReplace || proposalUpload,
        originalName: body.file.name,
        location: proposalUpload,
      };

      console.log("Response data:", data);
      return createResponse(201, "Upload berhasil", data);

    } catch (err: any) {
      console.error("Upload Error:", err);
      console.error("Error stack:", err.stack);
      return handleError(err, set);
    }
  }

  public async deleteLampiran(location: string, set: any) {
    try {
      console.log("=== DELETE LAMPIRAN DEBUG ===");
      console.log("File ID received:", location);

      if (!location) {
        console.error("No location provided");
        return createResponse(400, "Hapus gagal - location tidak ditemukan", "");
      }

      // Extract only filename if URL is provided
      // Example: https://minio.shariyl.cloud/persuratan/lampiran/filename.txt
      const filename = location.replace(/^https?:\/\/[^/]+\/[^/]+\/(lampiran|signature)\//, "");
      console.log("Filename extracted:", filename);

      const deleteResult = await this.minioService.deleteFile("lampiran", filename);

      console.log("Delete result:", deleteResult);

      return createResponse(200, "Lampiran berhasil dihapus", {
        type: "file",
        filename,
      });
    } catch (err: any) {
      console.error("Delete Error:", err);
      console.error("Error stack:", err.stack);
      return handleError(err, set);
    }
  }

  public async changeStatusPengajuanSurat(
    idPengajuan: number,
    options: {
      role: number;
      status: Status;
      keterangan?: string;
      roleTujuan?: number;
      nip?: string;
      uuids?: string[];
    },
    set: any
  ) {
    try {
      const pengajuanDetail = await this.pengajuanService.getByIdPengajuan(
        idPengajuan
      );
      const tipeSurat = pengajuanDetail?.tipe_suratId || "";
      const namaPemohon = pengajuanDetail?.mahasiswa?.user?.name || "Pemohon";

      // Khusus SPPTA: kontrol alur pembimbing 1 -> pembimbing 2 (opsional) -> Kaprodi -> Mahasiswa
      const pengajuanSppta = await this.pengajuanService.getByIdPengajuan(
        idPengajuan
      );
      if (
        pengajuanSppta?.tipe_suratId === "sppta" &&
        options.status === Status.DISETUJUI
      ) {
        // Koordinator TA tidak mengubah status di sini; mapping dilakukan via endpoint mapping
        if (options.role === ERole.DOSEN_PEMBIMBING) {
          const mapping = await this.mappingService.getByMahasiswaUuid(
            pengajuanSppta.uuid_mahasiswa
          );

          const lastProgressToDospem = pengajuanSppta.progresses.find(
            (p: any) =>
              p.roleId === ERole.DOSEN_PEMBIMBING &&
              p.status === Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING
          );
          const currentApproverUuid = lastProgressToDospem?.uuidTujuan;

          await this.progressService.create({
            idPengajuan,
            role: ERole.DOSEN_PEMBIMBING,
            status: Status.DISETUJUI_DOSEN_PEMBIMBING,
            keterangan: options.keterangan,
            uuidTujuan: currentApproverUuid ?? undefined,
          });

          if (mapping?.pembimbing2_uuid) {
            const isPembimbing1 =
              currentApproverUuid === mapping.pembimbing1_uuid;
            if (isPembimbing1) {
              // Teruskan ke Pembimbing 2
              await this.pengajuanService.changeStatusById(
                idPengajuan,
                Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING
              );
              await this.progressService.create({
                idPengajuan,
                role: ERole.DOSEN_PEMBIMBING,
                status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                uuidTujuan: mapping.pembimbing2_uuid,
              });

              this.notifyApproverByUuid(
                mapping.pembimbing2_uuid!,
                {
                  subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
                  html: `Dengan hormat, terdapat surat dari ${namaPemohon} yang menunggu persetujuan Bapak/Ibu selaku Dosen Pembimbing 2.`,
                },
                idPengajuan
              ).catch(() => { });

              set.status = 200;
              return createResponse(200, "Diteruskan ke Dosen Pembimbing 2");
            }
            // pembimbing 2 selesai -> Kaprodi
            await this.pengajuanService.changeStatusById(
              idPengajuan,
              Status.MENUNGGU_VERIFIKASI_KAPRODI
            );

            console.log("mapping pembimbing selesai, cari kaprodi:", pengajuanSppta);
            // cari Kaprodi per departemen
            const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
            const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
              typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
              ERole.KETUA_PRODI
            );
            const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
            await this.progressService.create({
              idPengajuan,
              role: ERole.KETUA_PRODI,
              status: Status.MENUNGGU_VERIFIKASI_KAPRODI,
              uuidTujuan: kaprodiUuid,
            });
            // Notifikasi Kaprodi (non-blocking)
            if (kaprodiUuid) {
              this.notifyApproverByUuid(kaprodiUuid, {
                subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
                html: `Dengan hormat, terdapat surat dari ${namaPemohon}  yang menunggu persetujuan Bapak/Ibu selaku Ketua Program Studi. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL}`
              }, idPengajuan).catch(() => { });
            }
            set.status = 200;
            return createResponse(200, 'Diteruskan ke Kaprodi');
          } else {
            // Tidak ada pembimbing 2 -> langsung ke Kaprodi
            await this.pengajuanService.changeStatusById(
              idPengajuan,
              Status.MENUNGGU_VERIFIKASI_KAPRODI
            );
            const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
            const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
              typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
              ERole.KETUA_PRODI
            );
            const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
            await this.progressService.create({
              idPengajuan,
              role: ERole.KETUA_PRODI,
              status: Status.MENUNGGU_VERIFIKASI_KAPRODI,
              uuidTujuan: kaprodiUuid,
            });
            // Notifikasi Kaprodi (non-blocking)
            if (kaprodiUuid) {
              this.notifyApproverByUuid(kaprodiUuid, {
                subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
                html: `Dengan hormat, terdapat surat dari ${namaPemohon}  yang menunggu persetujuan Bapak/Ibu selaku Ketua Program Studi. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL}`
              }, idPengajuan).catch(() => { });
            }
            set.status = 200;
            return createResponse(200, 'Diteruskan ke Kaprodi');
          }

          // Teruskan ke Kaprodi
          await this.pengajuanService.changeStatusById(
            idPengajuan,
            Status.MENUNGGU_VERIFIKASI_KAPRODI
          );

          // 🔥 PERBAIKAN: Ambil id_prodi dengan benar
          const mahasiswa = pengajuanSppta.mahasiswa;
          const id_prodi = mahasiswa.id_prodi; // Tambahkan ini untuk keperluan logging
          const kode_prodi = mahasiswa.prodi?.kode_prodi; // "240101"

          if (!kode_prodi) {
            throw new Error(
              `Kode prodi tidak ditemukan untuk mahasiswa ${mahasiswa.uuid}`
            );
          }

          // Convert string ke number
          const kodeProdiNum = parseInt(kode_prodi, 10); // 240101

          const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
            kodeProdiNum,
            ERole.KETUA_PRODI
          );

          console.log("🔍 Kaprodi ditemukan:", kaprodi);

          // 🔥 PERBAIKAN: Validasi Kaprodi harus ada
          if (!kaprodi || kaprodi.length === 0) {
            throw new Error(
              `Kaprodi tidak ditemukan untuk prodi (id: ${id_prodi}, kode: ${kode_prodi}). ` +
              `Pastikan ada pegawai dengan role ERole.KETUA_PRODI (Kaprodi) untuk prodi ini.`
            );
          }

          // Ambil kaprodi pertama (karena getPetugasByProdiAndRole return array)
          const kaprodiData = kaprodi[0];

          await this.progressService.create({
            idPengajuan,
            role: ERole.KETUA_PRODI,
            status: Status.MENUNGGU_VERIFIKASI_KAPRODI,
            uuidTujuan: kaprodiData.uuid, // Gunakan kaprodiData.uuid, bukan kaprodi.uuid
          });

          this.notifyApproverByUuid(
            kaprodiData.uuid, // Gunakan kaprodiData.uuid
            {
              subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
              html: `Dengan hormat, terdapat surat dari ${namaPemohon} yang menunggu persetujuan Bapak/Ibu selaku Ketua Program Studi.`,
            },
            idPengajuan
          ).catch(() => { });

          set.status = 200;
          return createResponse(200, "Diteruskan ke Kaprodi");
        }

        if (options.role === ERole.KETUA_PRODI) {
          // Kaprodi setuju -> kembali ke mahasiswa (Disetujui)
          await this.pengajuanService.changeStatusById(
            idPengajuan,
            Status.DISETUJUI
          );
          await this.progressService.create({
            idPengajuan,
            role: ERole.KETUA_PRODI,
            status: Status.DISETUJUI_KAPRODI,
            keterangan: options.keterangan,
          });
          await this.progressService.create({
            idPengajuan,
            role: ERole.PEMOHON,
            status: Status.DISETUJUI,
          });
          // Notifikasi ke Mahasiswa (non-blocking)
          this.notifyMahasiswa(
            pengajuanSppta.uuid_mahasiswa,
            {
              subject: `Status surat anda: DISETUJUI (${tipeSurat})`,
              html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} telah DISETUJUI.`,
            },
            idPengajuan
          ).catch(() => { });
          set.status = 200;
          return createResponse(
            200,
            "Surat disetujui Kaprodi dan dikembalikan ke Mahasiswa"
          );
        }
      }
      let dosenTujuan = undefined;
      if (options.nip) {
        dosenTujuan = await this.petugasService.getPetugasByNIP(options.nip);
      }

      if (!dosenTujuan) {
        // cari departemen dari idPengajuan
        const pengajuan = await this.pengajuanService.getByIdPengajuan(
          idPengajuan
        );
        if (pengajuan) {
          const departemen = pengajuan.mahasiswa.id_departemen || "0";
          dosenTujuan = await this.petugasService.getPetugasByDepartemenAndRole(
            departemen.toString(),
            options.roleTujuan!
          );
        }
      }

      switch (options.status) {
        case Status.DISETUJUI:
          const statusDisetujui = MappingRole.get(options.role)?.onStatusDisetujui;
          if (!statusDisetujui) {
            return createResponse(502, `ERROR | No 'Status Disetujui' for Enum ${ERole[options.role]}`);
          }

          if (!options.roleTujuan) {
            return createResponse(502, "ERROR | No roleTujuan provided");
          }

          const status = MappingRole.get(options.roleTujuan)?.onMenungguVerifikasi;
          if (!status) {
            return createResponse(502, `ERROR | No 'Status Menunggu Verifikasi' for Enum ${ERole[options.roleTujuan]}`);
          }


          await this.pengajuanService.changeStatusById(
            idPengajuan,
            status as Status
          );

          await this.progressService.create({
            idPengajuan: idPengajuan,
            role: options.role,
            status: statusDisetujui,
            keterangan: options.keterangan,
            uuidTujuan: dosenTujuan?.uuid,
          });

          // agar memungkinkan tujuan surat lebih dari satu orang dengan role yang sama
          if (options.uuids) {
            options.uuids.forEach(async (uuid) => {
              await this.progressService.create({
                idPengajuan: idPengajuan,
                role: options.roleTujuan!,
                status: status,
                uuidTujuan: uuid,
              });
              // Notifikasi ke masing-masing approver (non-blocking)
              this.notifyApproverByUuid(
                uuid,
                {
                  subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
                  html: `Dengan hormat, terdapat surat dari ${namaPemohon} (ID ${idPengajuan}) menunggu verifikasi Anda.`,
                },
                idPengajuan
              ).catch(() => { });
            });
          } else {
            await this.progressService.create({
              idPengajuan: idPengajuan,
              role: options.roleTujuan!,
              status: status,
              uuidTujuan: dosenTujuan?.uuid,
            });
            // Notifikasi ke approver tunggal (non-blocking)
            if (dosenTujuan?.uuid) {
              this.notifyApproverByUuid(
                dosenTujuan.uuid,
                {
                  subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
                  html: `Dengan hormat, terdapat surat dari ${namaPemohon} (ID ${idPengajuan}) menunggu verifikasi Anda.`,
                },
                idPengajuan
              ).catch(() => { });
            }
          }

          break;
        case Status.REVISI:
          await this.changeStatusHandleRevisi(idPengajuan, options, dosenTujuan, pengajuanDetail, tipeSurat, namaPemohon);
          break;
        case Status.DITOLAK:
          await this.changeStatusHandleDitolak(idPengajuan, options, dosenTujuan, pengajuanDetail, tipeSurat, namaPemohon);
          break;
      }

      set.status = 200;
      return createResponse(set.status, "Status telah diubah");
    } catch (err: any) {
      console.log("err pengajuan sppta", err);
      return handleError(err, set);
    }
  }

  // Admin Departemen Override Approval (minimal additive)
  public async overrideApproval(
    user: any,
    idPengajuan: number,
    body: { targetRole: number; action: "APPROVE" | "REJECT"; reason: string },
    set: any
  ) {
    try {
      // Guard: ensure user has Admin Departemen role (24)
      const roles: number[] = Array.isArray(user?.roleId) ? user.roleId : [];
      const isAdminDepartemen = (Array.isArray(user?.role) && user.role.includes("admin departemen")) || roles.includes(24);
      if (!isAdminDepartemen) {
        set.status = 403;
        return createResponse(403, "Forbidden: Khusus Admin Departemen");
      }

      const surat = await this.pengajuanService.getByIdPengajuan(idPengajuan);
      if (!surat) return createResponse(404, "Pengajuan tidak ditemukan");

      // Scope: Admin must be in same departemen as mahasiswa
      const adminPegawai = await this.petugasService.getPetugasByuuid(user.uuid);
      const suratDepartemen = surat?.mahasiswa?.id_departemen ?? null;
      const suratDepartemenFromProdi = (surat?.mahasiswa as any)?.prodi?.id_departemen ?? null;
      const sameDept = adminPegawai?.id_departemen && (
        adminPegawai.id_departemen === suratDepartemen ||
        adminPegawai.id_departemen === suratDepartemenFromProdi
      );
      if (!sameDept) {
        set.status = 403;
        return createResponse(403, "Forbidden: Beda departemen");
      }

  // Allow override for prodi/departemen steps
  // 21: Dospem, 22: Koordinator, 23: Kaprodi, 11: Sekretaris Kadep, 25: Kadep
  const allowedTargetRoles = [21, 22, 23, 11, 25];
      if (!allowedTargetRoles.includes(body.targetRole)) {
        set.status = 400;
        return createResponse(400, "Target role tidak didukung untuk override");
      }

      // Idempotency: if already has a terminal result (DISETUJUI/DITOLAK), prevent duplicate override
      if (surat.status === Status.DISETUJUI || surat.status === Status.DITOLAK) {
        return createResponse(409, "Surat sudah pada status final");
      }

  // Determine status updates based on action
      let nextStatus: Status = surat.status;
      let logStatus: Status;
      if (body.action === "APPROVE") {
        if (body.targetRole === 21) {
          // Approve as Dosen Pembimbing -> Follow SPPTA logic: may go to pembimbing2 or kaprodi
          logStatus = Status.DISETUJUI_DOSEN_PEMBIMBING;
        } else if (body.targetRole === 23) {
          logStatus = Status.DISETUJUI_KAPRODI;
        } else {
          logStatus = Status.DISETUJUI;
        }
      } else {
        // REJECT -> DITOLAK
        logStatus = Status.DITOLAK;
        nextStatus = Status.DITOLAK;
      }

      // Log override progress entry (audit)
      await this.progressService.create({
        idPengajuan,
        role: body.targetRole,
        status: logStatus,
        keterangan: body.reason,
        is_override: true,
        override_reason: body.reason,
        original_role: body.targetRole,
        override_by_uuid: user.uuid,
        override_at: new Date(),
      });

      // Apply state transition minimal: if approve as Kaprodi, finish; if approve as Dospem, forward similar to SPPTA
      // Track which UUID got "signed" so we can inject TTD into state_surat
      let dosenApprovedUuid: string | undefined;
      let kaprodiApprovedUuid: string | undefined;
      if (body.action === "APPROVE") {
        if (body.targetRole === 23 || body.targetRole === 25) {
          await this.pengajuanService.changeStatusById(idPengajuan, Status.DISETUJUI);
          await this.progressService.create({ idPengajuan, role: 1, status: Status.DISETUJUI });
          // capture kaprodi uuid if available for TTD injection below
          try {
            const id_prodi = surat.mahasiswa.prodi?.kode_prodi || 0;
            const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
              typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
              23
            );
            kaprodiApprovedUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
          } catch {}
        } else if (body.targetRole === 21) {
          // try to forward to next step similar to SPPTA flow
          const pengajuanSppta = surat;
          if (pengajuanSppta?.tipe_suratId === 'sppta') {
            const mapping = await this.mappingService.getByMahasiswaUuid(pengajuanSppta.uuid_mahasiswa);
            if (mapping) {
              // Determine which Dospem is currently pending by checking latest progress aimed at role 21 with waiting/revisi status
              const waitingStatuses = [
                Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
              ];
              const latestPendingForDospem = (pengajuanSppta.progresses || []).find((p: any) => waitingStatuses.includes(p.status));
              const currentDospemUuid = latestPendingForDospem?.uuidTujuan;

              const pembimbing1 = (mapping as any)?.pembimbing1_uuid || null;
              const pembimbing2 = (mapping as any)?.pembimbing2_uuid || null;

              // If currently at Dospem 2, advance to Kaprodi
              if (pembimbing2 && currentDospemUuid && currentDospemUuid === pembimbing2) {
                // mark dosenApprovedUuid for TTD injection (pembimbing2)
                dosenApprovedUuid = pembimbing2;
                // Close pending at Dospem 2 so it disappears from their queue
                await this.progressService.closeLatestWaiting({
                  idPengajuan,
                  roleId: 21,
                  uuidTujuan: pembimbing2,
                  waitingStatuses,
                  newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING,
                  is_override: true,
                  override_reason: body.reason,
                  override_by_uuid: user.uuid,
                  override_at: new Date()
                });
                await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
                const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
                const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
                  typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
                  23
                );
                const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
                kaprodiApprovedUuid = kaprodiUuid;
                await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiUuid });
              } else if (pembimbing2 && (!currentDospemUuid || currentDospemUuid === pembimbing1)) {
                // If at Dospem 1 (or current unknown but mapping has dospem2), forward to Dospem 2
                if (pembimbing1) {
                  // mark dosenApprovedUuid for TTD injection (pembimbing1)
                  dosenApprovedUuid = pembimbing1;
                  // Close pending at Dospem 1 so it disappears from their queue
                  await this.progressService.closeLatestWaiting({
                    idPengajuan,
                    roleId: 21,
                    uuidTujuan: pembimbing1,
                    waitingStatuses,
                    newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING,
                    is_override: true,
                    override_reason: body.reason,
                    override_by_uuid: user.uuid,
                    override_at: new Date()
                  });
                }
                await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING);
                await this.progressService.create({ idPengajuan, role: 21, status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, uuidTujuan: pembimbing2 });
              } else {
                // No pembimbing 2 mapping -> go to Kaprodi
                if (pembimbing1 && currentDospemUuid === pembimbing1) {
                  // mark dosenApprovedUuid for TTD injection (pembimbing1)
                  dosenApprovedUuid = pembimbing1;
                  await this.progressService.closeLatestWaiting({
                    idPengajuan,
                    roleId: 21,
                    uuidTujuan: pembimbing1,
                    waitingStatuses,
                    newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING,
                    is_override: true,
                    override_reason: body.reason,
                    override_by_uuid: user.uuid,
                    override_at: new Date()
                  });
                }
                await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
                const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
                const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
                  typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
                  23
                );
                const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
                kaprodiApprovedUuid = kaprodiUuid;
                await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiUuid });
              }
            } else {
              // Fallback if mapping missing: advance to Kaprodi
              // best-effort close any pending at Dospem 1
              try {
                await this.progressService.closeLatestWaiting({
                  idPengajuan,
                  roleId: 21,
                  uuidTujuan: (surat as any)?.progresses?.find((p: any) => p.roleId === 21)?.uuidTujuan || '',
                  waitingStatuses: [
                    Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                    Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
                  ],
                  newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING,
                  is_override: true,
                  override_reason: body.reason,
                  override_by_uuid: user.uuid,
                  override_at: new Date()
                });
              } catch {}
              await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
              const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
              const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
                typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
                23
              );
              const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
              kaprodiApprovedUuid = kaprodiUuid;
              await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiUuid });
            }
          }
        } else if (body.targetRole === 22) {
          // Approve as Koordinator -> forward to Dospem 1 (SPPTA)
          if (surat.tipe_suratId === 'sppta') {
            const mapping = await this.mappingService.getByMahasiswaUuid(surat.uuid_mahasiswa);
            if (!mapping?.pembimbing1_uuid) {
              return createResponse(400, "Mapping pembimbing belum ditentukan");
            }
            await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING);
            await this.progressService.create({ idPengajuan, role: 21, status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, uuidTujuan: mapping.pembimbing1_uuid });
          } else {
            // Minimal safe: finalize approval if tipe surat tidak dikenali
            await this.pengajuanService.changeStatusById(idPengajuan, Status.DISETUJUI);
            await this.progressService.create({ idPengajuan, role: 1, status: Status.DISETUJUI });
          }
        } else if (body.targetRole === 11) {
          // Sekretaris Kadep -> forward to Kadep 25
          const adminPegawai = await this.petugasService.getPetugasByuuid(user.uuid);
          const departemenId = adminPegawai?.id_departemen ? String(adminPegawai.id_departemen) : undefined;
          if (!departemenId) return createResponse(400, "Departemen Admin tidak ditemukan");
          const kadep = await this.petugasService.getPetugasByDepartemenAndRole(departemenId, 25);
          const kadepUuid = (kadep as any)?.uuid;
          await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KADEP);
          await this.progressService.create({ idPengajuan, role: 25, status: Status.MENUNGGU_VERIFIKASI_KADEP, uuidTujuan: kadepUuid });
        }
      } else {
        // REJECT branch (override penolakan)
        // 1) Validation: alasan wajib
        const reason = (body.reason || '').trim();
        if (!reason || reason.length < 3) {
          return createResponse(400, "Alasan penolakan override wajib diisi");
        }

        // 2) Tentukan status waiting yang mungkin aktif pada targetRole
        const waitingStatusesMap: Record<number, Status[]> = {
          21: [Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, Status.PERLU_DIREVISI_DOSEN_PEMBIMBING],
          22: [Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR, Status.PERLU_DIREVISI_DOSEN_KOORDINATOR],
          23: [Status.MENUNGGU_VERIFIKASI_KAPRODI, Status.PERLU_DIREVISI_KAPRODI],
          11: [Status.MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP, Status.PERLU_DIREVISI_SEKRETARIS_KADEP],
          25: [Status.MENUNGGU_VERIFIKASI_KADEP, Status.PERLU_DIREVISI_KADEP],
        };

        // 3) Tentukan status penolakan spesifik per role jika tersedia (fallback ke DITOLAK)
        const rejectedStatusMap: Record<number, Status> = {
          21: Status.DITOLAK_DOSEN_PEMBIMBING,
          22: Status.DITOLAK_DOSEN_KOORDINATOR,
          23: Status.DITOLAK_KAPRODI,
          11: Status.DITOLAK_SEKRETARIS_KADEP,
          25: Status.DITOLAK_KADEP,
        };
        const rejectedStatus = rejectedStatusMap[body.targetRole] ?? Status.DITOLAK;

        // 4) Tutup progress waiting terakhir untuk targetRole jika dapat diidentifikasi
        try {
          const waitingStatuses = waitingStatusesMap[body.targetRole] || [];
          // Cari uuidTujuan terbaru untuk role target jika ada progress menunggu
          const latestPending = (surat as any)?.progresses?.find((p: any) => waitingStatuses.includes(p.status) && p.roleId === body.targetRole);
          const uuidTujuan = latestPending?.uuidTujuan || '';
          if (waitingStatuses.length && uuidTujuan) {
            await this.progressService.closeLatestWaiting({
              idPengajuan,
              roleId: body.targetRole,
              uuidTujuan,
              waitingStatuses,
              newStatus: rejectedStatus,
              keterangan: reason,
              is_override: true,
              override_reason: reason,
              override_by_uuid: user.uuid,
              override_at: new Date(),
            });
          }
        } catch {}

        // 5) Log progress override penolakan (audit)
        await this.progressService.create({
          idPengajuan,
          role: body.targetRole,
          status: rejectedStatus,
          keterangan: reason,
          is_override: true,
          override_reason: reason,
          original_role: body.targetRole,
          override_by_uuid: user.uuid,
          override_at: new Date(),
        });

        // 6) Set status surat ke DITOLAK (utama)
        await this.pengajuanService.changeStatusById(idPengajuan, Status.DITOLAK, reason);

        // 7) Notifikasi ke Mahasiswa
        const namaPemohon = surat?.mahasiswa?.user?.name || "Pemohon";
        this.notifyMahasiswa(surat.uuid_mahasiswa, {
          subject: `Status surat anda: DITOLAK (${surat.tipe_suratId})`,
          html: `Halo ${namaPemohon}, pengajuan surat (${surat.tipe_suratId}) dengan ID ${idPengajuan} DITOLAK oleh Admin Departemen melalui override. Alasan: ${reason || '-'}.`
        }, idPengajuan).catch(() => {});
      }

      // Inject TTD into state_surat when possible so PDF menampilkan tanda tangan meskipun via override
      try {
        if (body.action === 'APPROVE' && surat?.tipe_suratId === 'sppta') {
          // Load current state_surat
          const raw = (await this.pengajuanService.getByIdPengajuan(idPengajuan))?.state_surat as any;
          let parsed: any = typeof raw === 'string' ? raw : '';
          try { parsed = typeof parsed === 'string' ? JSON.parse(parsed) : parsed; } catch {}
          try { parsed = typeof parsed === 'string' ? JSON.parse(parsed) : parsed; } catch {}
          if (!parsed || typeof parsed !== 'object') parsed = {};

          // helper to fetch signature_url for a given uuid
          const getSignatureByUuid = async (uuid?: string) => {
            if (!uuid) return '';
            const pegawai = await this.petugasService.getAllDataPetugasByuuid(uuid);
            const sig = (pegawai as any)?.user?.TandaTangan?.[0]?.signature_url || '';
            return sig || '';
          };

          // When overriding Dospem, set ttd for pembimbing yang disetujui
          if (body.targetRole === 21 && dosenApprovedUuid) {
            const mapping = await this.mappingService.getByMahasiswaUuid(surat.uuid_mahasiswa);
            const pembimbing1 = (mapping as any)?.pembimbing1_uuid || null;
            const pembimbing2 = (mapping as any)?.pembimbing2_uuid || null;
            const sig = await getSignatureByUuid(dosenApprovedUuid);
            parsed.dosen = parsed.dosen || {};
            parsed.dosen.pembimbing1 = parsed.dosen.pembimbing1 || {};
            parsed.dosen.pembimbing2 = parsed.dosen.pembimbing2 || {};
            if (pembimbing2 && dosenApprovedUuid === pembimbing2) {
              parsed.dosen.pembimbing2.ttd = sig;
            } else {
              parsed.dosen.pembimbing1.ttd = sig;
            }
          }

          // When overriding Kaprodi (or finishing step that leads to Kaprodi), set kaprodi.ttd if available
          if ((body.targetRole === 23 || body.targetRole === 25) || kaprodiApprovedUuid) {
            const sigK = await getSignatureByUuid(kaprodiApprovedUuid);
            if (sigK) {
              parsed.dosen = parsed.dosen || {};
              parsed.dosen.kaprodi = parsed.dosen.kaprodi || {};
              parsed.dosen.kaprodi.ttd = sigK;
            }
          }

          await this.pengajuanService.changeStateSuratById(idPengajuan, JSON.stringify(parsed));
        }
      } catch (err) {
        console.warn('Gagal injeksi TTD ke state_surat saat override:', err);
      }

      return createResponse(200, "Override berhasil dicatat");
    } catch (err: any) {
      return handleError(err, set);
    }

  }


  private async changeStatusHandleDitolak(
    idPengajuan: number,
    options: any,
    dosenTujuan: any,
    pengajuanDetail: any,
    tipeSurat: string,
    namaPemohon: string
  ) {
    await this.progressService.create({
      idPengajuan: idPengajuan,
      role: options.role,
      status: options.status,
      keterangan: options.keterangan,
      uuidTujuan: dosenTujuan?.uuid,
    });
    await this.pengajuanService.changeStatusById(
      idPengajuan,
      options.status,
      options.keterangan
    );
    // Notifikasi ke Mahasiswa: Ditolak (non-blocking)
    this.notifyMahasiswa(
      pengajuanDetail?.uuid_mahasiswa || "",
      {
        subject: `Status surat anda: DITOLAK (${tipeSurat})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} DITOLAK. Keterangan: ${options.keterangan || "-"}.`,
      },
      idPengajuan
    ).catch(() => { });
  }

  private async changeStatusHandleRevisi(idPengajuan: number, options: { role: number; status: Status; keterangan?: string; roleTujuan?: number; nip?: string; uuids?: string[]; }, dosenTujuan: ({ user: { uuid: string; }; } & { uuid: string; createdAt: Date | null; updatedAt: Date | null; deletedAt: Date | null; id_departemen: number | null; id_prodi: number | null; no_hp: string | null; nip: string; jabatan: string; }) | { uuid: string; name: string; email: string; Pegawai: { uuid: string; createdAt: Date | null; updatedAt: Date | null; deletedAt: Date | null; id_departemen: number | null; id_prodi: number | null; no_hp: string | null; nip: string; jabatan: string; } | null; TandaTangan: { createdAt: Date | null; updatedAt: Date | null; deletedAt: Date | null; jabatan: string; id: number; uuid_user: string; signature_url: string; is_active: boolean; }[]; } | null | undefined, pengajuanDetail, tipeSurat: string, namaPemohon: string) {
    await this.progressService.create({
      idPengajuan: idPengajuan,
      role: options.role,
      status: options.status,
      keterangan: options.keterangan,
      uuidTujuan: dosenTujuan?.uuid,
    });
    await this.progressService.create({
      idPengajuan: idPengajuan,
      role: options.roleTujuan!,
      status: Status.PERLU_DIREVISI_PEMOHON,
      keterangan: options.keterangan,
    });
    await this.pengajuanService.changeStatusById(
      idPengajuan,
      options.status,
      options.keterangan
    );
    // Notifikasi ke Mahasiswa: Perlu Revisi (non-blocking)
    this.notifyMahasiswa(
      pengajuanDetail?.uuid_mahasiswa || "",
      {
        subject: `Status surat anda: PERLU REVISI (${tipeSurat})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} memerlukan revisi. Keterangan: ${options.keterangan || "-"}.`,
      },
      idPengajuan
    ).catch(() => { });
  }

  public async getAllPengajuanSurat(query: any, set: any) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const { pengajuan, total } = await this.pengajuanService.getAll(
        size,
        offset
      );
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);

      return createResponse(200, "Success", pengajuan, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async changeInformation(idPengajuan: number, body: any, set: any) {
    try {
      const result = await this.pengajuanService.changeInformationById(
        idPengajuan,
        JSON.stringify(body.information[0])
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllPengajuanSuratByPemohonId(
    nim: string,
    query: any,
    set: any
  ) {
    try {

      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const { pengajuan, total } = await this.pengajuanService.getByNIMPemohon(
        nim,
        size,
        offset
      );
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);

      return createResponse(200, "Success", pengajuan, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      console.log(err);
      return handleError(err, set);
    }
  }

  @WithAsyncLogging()
  public async getPengajuanSuratByPengajuanId(idPengajuan: number, set: any) {
    try {
      const result = await this.pengajuanService.getByIdPengajuan(idPengajuan);
      Logger.Log()
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getDashboardInformation(uuid: string, role: number, set: any) {
    try {

      if (role == ERole.ADMIN_DEPARTEMEN) {
        // Include override candidates within same departemen for Admin Dep dashboard
        const petugas = await this.petugasService.getPetugasByuuid(uuid);
        const departemenId = petugas?.id_departemen ?? 0;
        const assignedStatuses = [
          Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
          Status.PERLU_DIREVISI_ADMIN_DEPARTEMEN,
        ];
        const overrideStatuses = [
          Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
          Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
          Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
          Status.PERLU_DIREVISI_DOSEN_KOORDINATOR,
          Status.MENUNGGU_VERIFIKASI_KAPRODI,
          Status.PERLU_DIREVISI_KAPRODI,
          Status.MENUNGGU_VERIFIKASI_KADEP,
          Status.PERLU_DIREVISI_KADEP,
          Status.MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP,
          Status.PERLU_DIREVISI_SEKRETARIS_KADEP,
        ];
        const { assigned, override, summary } = await this.pengajuanService.getAntrianTiapSuratWithOverride(
          uuid, departemenId, assignedStatuses, overrideStatuses
        );
        return createResponse(200, "Success", { assigned, override, summary });
      } 

      let getStatusFilter = MappingRole.get(role)?.dashboardFilter || [Status.ANTREAN];

      const result = await this.pengajuanService.getAntrianTiapSurat(
        uuid,
        getStatusFilter
      );


       
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllPengajuanSuratByUUIDVerificator(
    uuid: string,
    options: { role: number; override?: number },
    query: any,
    set: any
  ) {
    console.log("Data get all pengajuan surat:", uuid, options.role);
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

  let status: Status[] = [];
      switch (options.role) {
        case 2:
          status = [
            Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
          ];
          break;
        case 21:
          status = [
            Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
          ];
          break;
        case 22:
          status = [
            Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
            Status.PERLU_DIREVISI_DOSEN_KOORDINATOR,
          ];
          break;
        case ERole.KETUA_PRODI:
          status = [
            Status.MENUNGGU_VERIFIKASI_KAPRODI,
            Status.PERLU_DIREVISI_KAPRODI,
          ];
          break;
        case 24: {
          if (options.override === 1) {
            const petugas = await this.petugasService.getPetugasByuuid(uuid);
            const departemenId = petugas?.id_departemen ?? 0;
            const page = parseInt(query.page as string, 10) || 1;
            const size = parseInt(query.size as string, 10) || 10;
            const offset = (page - 1) * size;
            const { pengajuan, total } = await this.pengajuanService.getByStatusdanUUIDOrOverrideAdmin(
              uuid,
              departemenId,
              size,
              offset
            );
            const resultTotal = total;
            const lastPage = Math.ceil(resultTotal / size);
            return createResponse(200, "Success", pengajuan, {
              size: size,
              page: page,
              last_page: lastPage,
              total: resultTotal,
            });
          }
          status = [
            Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
            Status.PERLU_DIREVISI_ADMIN_DEPARTEMEN,
          ];
          break;
        }
        case 25:
          status = [
            Status.MENUNGGU_VERIFIKASI_KADEP,
            Status.PERLU_DIREVISI_KADEP,
          ];
          break;
        case 27:
          status = [
            Status.MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
          ];
          break;
      }

      console.log("Status yang dicari:", status);
      const { pengajuan, total } =
        await this.pengajuanService.getByStatusdanUUID(
          status,
          uuid,
          size,
          offset,
          options.role
        );
      console.log("Pengajuan yang ditemukan:", pengajuan, total);
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);
      return createResponse(200, "Success", pengajuan, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllPengajuanSuratByRole(
    options: {
      role: number,
      tipe_surat?: string
    },
    query: any,
    set: any
  ) {
    try {
      const { role } = options;
      const { tipe_surat } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      // mapping status
      let status: Status[] = [];

      switch (options.role) {
        case ERole.PEMOHON:
          status = [
            Status.MENUNGGU_VERIFIKASI_PEMOHON,
            Status.PERLU_DIREVISI_PEMOHON,
          ];
          break;
        case ERole.SUPERVISOR_AKADEMIK:
          if (tipe_surat == EMasterSurat.AK009) {
            status = [
              // Status.PENGAJUAN_MENUNGGU_PERSETUJUAN_SUPERVISOR_AKADEMIK
              Status.MENUNGGU_PERSETUJUAN_SUPERVISOR_AKADEMIK
            ]
          } else {
            status = [
              Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
              Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK
            ]
          }
          break;
        case ERole.SUPERVISOR_KEMAHASISWAAN:
          status = [
            Status.MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
            Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
          ];
          break;
        case ERole.PETUGAS_TU:
          status = [
            Status.MENUNGGU_VERIFIKASI_PETUGAS_TU,
            Status.PERLU_DIREVISI_PETUGAS_TU,
          ];
          break;
        case ERole.DEKAN:
          status = [
            Status.MENUNGGU_VERIFIKASI_DEKAN,
            Status.PERLU_DIREVISI_DEKAN,
          ];
          break;
        case ERole.WAKIL_DEKAN_1:
          status = [
            Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
          ];
          break;
        case ERole.WAKIL_DEKAN_2:
          status = [
            Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
          ];
          break;
        case ERole.MANAJER_TU:
          status = [
            Status.MENUNGGU_VERIFIKASI_MANAJER_TU,
            Status.PERLU_DIREVISI_MANAJER_TU,
          ];
          break;
        case ERole.PETUGAS_AKADEMIK:
          if (tipe_surat == EMasterSurat.AK009) {
            status = [
              Status.PENGAJUAN_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK
            ]
          } else {
            status = [
              Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
              Status.PERLU_DIREVISI_PETUGAS_AKADEMIK
            ]
          }
          break;
        case ERole.UPA:
          status = [Status.PENOMORAN];
          break;
        case ERole.SEKRETARIS_KADEP:
          status = [
            Status.MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP,
            Status.PERLU_DIREVISI_SEKRETARIS_KADEP,
          ];
          break;
        case 12:
          status = [
            Status.MENUNGGU_VERIFIKASI_KADEP,
            Status.PERLU_DIREVISI_KADEP,
          ];
          break;
        case ERole.SUPERVISOR_SUMBERDAYA:
          status = [
            Status.MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
          ];
          break;
        default:
          status = [Status.ANTREAN];
      }

      const { pengajuan, total } = await this.pengajuanService.getByStatus(
        status,
        size,
        offset
      );
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);

      return createResponse(200, "Success", pengajuan, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllHistorySuratByRole(
    uuid: string,
    options: { role: number },
    query: any,
    set: any
  ) {
    try {
      const { role } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      // mapping status
      let excludeStatus = MappingRole.get(options.role)?.historyExcludeStatus || [Status.ANTREAN];

      const { pengajuan, total } =
        await this.pengajuanService.getByExcludedStatus(
          uuid,
          excludeStatus,
          role,
          size,
          offset
        );
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);

      return createResponse(200, "Success", pengajuan, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async verifyBatch(
    options: {
      role: number;
      uuidTujuan: string[];
      idPengajuan: number[];
      keterangan?: string;
    },
    set: any
  ) {
    try {
      const { idPengajuan } = options;
      for (const id of idPengajuan) {
        let status = undefined;
        const statusDisetujui = MappingRole.get(options.role)?.onStatusDisetujui;
        if (!statusDisetujui) {
          return createResponse(502, `ERROR | No 'Status Disetujui' for Enum ${ERole[options.role]}`);
        }

        const pengajuan = await this.pengajuanService.getByIdPengajuan(id);
        if (pengajuan?.tipe_suratId === EMasterSurat.AK015) {
          if (options.role === ERole.SUPERVISOR_AKADEMIK) {
            // spv, berarti tujuan petugas
            await this.progressService.create({
              idPengajuan: id,
              role: options.role,
              status: statusDisetujui,
              keterangan: options.keterangan || "ok",
            });
            for (const uuid of options.uuidTujuan) {
              const pegawai = await this.petugasService.getPetugasByuuid(
                uuid.toString()
              );
              if (pegawai) {
                // change progress
                if (pegawai) {
                  await this.disposisiService.create(
                    id,
                    pegawai.nip,
                    options.keterangan
                  );
                }
                await this.progressService.create({
                  idPengajuan: id,
                  role: pegawai!.user.HakAkses[0].roleRef.id,
                  status: Status.ANTREAN,
                });
              }
              await this.pengajuanService.changeStatusById(
                id,
                Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK
              );
            }
          }

          break;
        }
        set.status = 201;
        return createResponse(set.status, "Pengajuan berhasil diverifikasi");
      }
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async giveNomorSurat(
    idSurat: number,
    options: { nomorSurat: string },
    set: any
  ) {
    try {
      await this.pengajuanService.changeNomorSurat(idSurat, options.nomorSurat);
      await this.pengajuanService.changeStatusById(idSurat, Status.DISETUJUI);
      await this.progressService.create({
        idPengajuan: idSurat,
        role: ERole.WAKIL_DEKAN_2,
        status: Status.DISETUJUI,
      });
      set.status = 201;
      return createResponse(set.status, "Nomor Surat berhasil diberikan");
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  // add API from Teja
  public async uploadTtdPegawai(
    uuid: string,
    options: { file: File },
    set: any
  ) {
    // Validate input first (before any operations)
    if (!uuid) {
      return createResponse(400, "UUID pegawai tidak ditemukan");
    }

    if (!options.file) {
      return createResponse(400, "File tidak ditemukan");
    }

    let uploadedFile: { nameReplace: string } | null = null;

    try {
      // 1. Check if pegawai exists BEFORE uploading
      const petugas = await this.petugasService.getPetugasByuuid(uuid);

      if (!petugas) {
        return createResponse(404, "Pegawai tidak ditemukan");
      }

      // 2. Upload file only after validation passes
      console.log("Uploading TTD for pegawai:", uuid);
      uploadedFile = await this.minioService.uploadFile(
        options.file,
        "signature/"
      );
      console.log("TTD uploaded successfully:", uploadedFile.nameReplace);

      // 3. Check for existing signature
      const existingTtd = await db.tandaTangan.findFirst({
        where: {
          uuid_user: petugas.uuid,
          is_active: true,
        },
      });

      let result;

      if (!existingTtd) {
        // Create new signature
        result = await db.tandaTangan.create({
          data: {
            uuid_user: petugas.uuid,
            jabatan: petugas.jabatan,
            signature_url: uploadedFile.nameReplace,
            is_active: true,
          },
        });
        console.log("New TTD created:", result);
      } else {
        // Update existing signature
        result = await db.tandaTangan.updateMany({
          where: {
            uuid_user: petugas.uuid,
            is_active: true,
          },
          data: {
            signature_url: uploadedFile.nameReplace,
          },
        });
        console.log("TTD updated:", result);

        // Get the updated record to return
        result = await db.tandaTangan.findFirst({
          where: {
            uuid_user: petugas.uuid,
            is_active: true,
          },
        });
      }

      set.status = 201;
      return createResponse(
        201,
        existingTtd ? "Tanda tangan berhasil diupdate" : "Tanda tangan berhasil diupload",
        result
      );

    } catch (err: any) {
      console.error("Error uploading TTD:", err);

      // Rollback: Delete uploaded file if database operation failed
      if (uploadedFile) {
        try {
          await this.minioService.deleteFile(
            "signature",
            uploadedFile.nameReplace
          );
          console.log("Rolled back uploaded file:", uploadedFile.nameReplace);
        } catch (rollbackErr) {
          console.error("Failed to rollback file upload:", rollbackErr);
          // Log this for manual cleanup if needed
        }
      }

      return handleError(err, set);
    }
  }

  public async changeStateSurat(idPengajuan: number, body: any, set: any) {
    try {
      const result = await this.pengajuanService.changeStateSuratById(
        idPengajuan,
        JSON.stringify(body.state_surat)
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllForMonitoring(query: any, set: any) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const filters = {
        q: query.q as string | undefined,
        status: query.status as string | undefined,
        tipe: query.tipe as string | undefined,
        departemen: query.departemen as string | undefined,
        prodi: query.prodi as string | undefined,
        startDate: query.startDate as string | undefined,
        endDate: query.endDate as string | undefined,
      };

      const { pengajuan, total } =
        await this.pengajuanService.getAllForMonitoring(filters, size, offset);

      const lastPage = Math.ceil(total / size);
      return createResponse(200, "Success", pengajuan, {
        size,
        page,
        last_page: lastPage,
        total,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getPengajuanSuratByPengajuanIdHash(
    idPengajuan: string,
    set: any
  ) {
    try {
      let decryptedMessage = await decrypt_surat_id(idPengajuan);

      if (decryptedMessage == undefined) {
        return createResponse(500, "Fails to decrypt");
      }

      const result = await this.pengajuanService.getByIdPengajuan(
        parseInt(decryptedMessage)
      );

      console.log("Database result:", result ? "FOUND" : "NOT FOUND");
      return createResponse(200, "Success", result);
    } catch (err: any) {
      console.log(err);
      return createResponse(500, "Error: " + err.message, null);
    }
  }

  // Helper: kirim email ke approver berdasarkan uuid pegawai (user.uuid)
  public async notifyApproverByUuid(
    uuid: string,
    content: { subject: string; html: string },
    pengajuanId?: number
  ) {
    try {
      const pegawai = await this.petugasService.getPetugasByuuid(uuid);
      const toEmail = (pegawai as any)?.user?.email || (pegawai as any)?.email;
      if (!toEmail) return;
      // Fire-and-forget email + logging
      this.mailService
        .sendMail(toEmail, content.subject, content.html)
        .then(async (res: any) => {
          const isDisabled = !!res?.info?.disabled;
          await this.emailLogService.insertEmailLog({
            pengajuanId: pengajuanId ?? null,
            toEmail,
            subject: content.subject,
            body: content.html,
            success: res.success && !isDisabled,
            messageId:
              res.success && !isDisabled ? res.info?.messageId || null : null,
            lastError: !res.success
              ? String(res.error)
              : isDisabled
                ? "mail disabled"
                : null,
          });
        })
        .catch(async (err) => {
          await this.emailLogService.insertEmailLog({
            pengajuanId: pengajuanId ?? null,
            toEmail,
            subject: content.subject,
            body: content.html,
            success: false,
            lastError: String(err),
          });
        });
    } catch (e) {
      console.warn("Gagal mengirim email approver:", e);
    }
  }

  // Helper: kirim email ke mahasiswa berdasarkan uuid user
  public async notifyMahasiswa(
    uuidMahasiswa: string,
    content: { subject: string; html: string },
    pengajuanId?: number
  ) {
    try {
      if (!uuidMahasiswa) return;
      const user = await db.user.findUnique({
        where: { uuid: uuidMahasiswa },
        select: { email: true, name: true },
      });
      if (!user?.email) return;
      const toEmail = user.email;
      // Fire-and-forget email + logging
      this.mailService
        .sendMail(toEmail, content.subject, content.html)
        .then(async (res: any) => {
          const isDisabled = !!res?.info?.disabled;
          await this.emailLogService.insertEmailLog({
            pengajuanId: pengajuanId ?? null,
            toEmail,
            subject: content.subject,
            body: content.html,
            success: res.success && !isDisabled,
            messageId:
              res.success && !isDisabled ? res.info?.messageId || null : null,
            lastError: !res.success
              ? String(res.error)
              : isDisabled
                ? "mail disabled"
                : null,
          });
        })
        .catch(async (err) => {
          await this.emailLogService.insertEmailLog({
            pengajuanId: pengajuanId ?? null,
            toEmail,
            subject: content.subject,
            body: content.html,
            success: false,
            lastError: String(err),
          });
        });
    } catch (e) {
      console.warn("Gagal mengirim email mahasiswa:", e);
    }
  }

  /**
   * Punya Aldi untuk approval AK09 flow
   * @param idSurat 
   * @param options 
   * @param set 
   * @returns 
   */
  public async approvePengajuan(idSurat: number, options: { tipe_surat: string }, set: any) {
    try {
      let role = 0
      switch (options.tipe_surat) {
        case EMasterSurat.AK009:
          // status = Status.PENGAJUAN_DISETUJUI_SUPERVISOR_AKADEMIK
          role = ERole.SUPERVISOR_AKADEMIK;
          break;
        case EMasterSurat.BEBAS_PERPUS:
          // status = Status.PENGAJUAN_DIVERIFIKASI_PUSTAKAWAN
          role = 11
          break;
        case EMasterSurat.BEBAS_KEUANGAN:
          // status = Status.KEUANGAN_DISETUJUI_SUPERVISOR_SUMBERDAYA
          role = ERole.SUPERVISOR_SUMBERDAYA;
          break;
        case EMasterSurat.BEBAS_UPA:
          // status = Status.UPA_DISETUJUI_SUPERVISOR_SUMBERDAYA
          role = ERole.SUPERVISOR_SUMBERDAYA;
      }
      await this.pengajuanService.changeStatusById(idSurat, Status.DISETUJUI);
      await this.progressService.create({ idPengajuan: idSurat, role: role, status: Status.DISETUJUI });
      set.status = 201;
      return createResponse(set.status, "Pengajuan Berhasil Disetujui");
    } catch (err: any) {
      return handleError(err, set);
    }
  }
}
