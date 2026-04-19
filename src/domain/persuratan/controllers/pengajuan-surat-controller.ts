import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { ProgressService } from "../services/progress-service";
import { MahasiswaService } from "../services/mahasiswa-service";
import { MinioService } from "../services/minio-service";
import { LampiranService } from "../services/lampiran-service";
import { PetugasService } from "../services/petugas-service";
import { DisposisiService } from "../services/disposisi-service";
import { PembimbingMappingService } from "../services/pembimbing-mapping-service";
import { SuratKeluarService } from "../services/surat-keluar-service";
import db from "../../../infrastructure/database/db";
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

// Extract Class results
import { NotificationHelper } from "./notification-helper";
import { PengajuanStatusHandler } from "./pengajuan-status-handler";
import { PengajuanOverrideHandler } from "./pengajuan-override-handler";

type SuratHandler = (
  uuid: string,
  options: {
    tipe_suratId?: string;
    information?: string;
    listLampiran?: string;
  },
  set: any,
  parent: PengajuanController,
) => Promise<any>;

export class PengajuanController {
  public pengajuanService: PengajuanService;
  public progressService: ProgressService;
  public mahasiswaService: MahasiswaService;
  public minioService: MinioService;
  public lampiranService: LampiranService;
  public petugasService: PetugasService;
  public disposisiService: DisposisiService;
  public mappingService: PembimbingMappingService;
  public suratKeluarService: SuratKeluarService;
  public mailService: MailService;
  public emailLogService: EmailLogService;

  // Persuratan sub-controllers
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

  // Extract Class: delegasi ke class-class baru
  public notificationHelper: NotificationHelper;
  private statusHandler: PengajuanStatusHandler;
  private overrideHandler: PengajuanOverrideHandler;

  constructor(
    pengajuanService: PengajuanService,
    progressService: ProgressService,
    mahasiswaService: MahasiswaService,
    minioService: MinioService,
    lampiranService: LampiranService,
    petugasService: PetugasService,
    disposisiService: DisposisiService,
    mappingService: PembimbingMappingService,
    suratKeluarService: SuratKeluarService,
  ) {
    this.pengajuanService = pengajuanService;
    this.progressService = progressService;
    this.mahasiswaService = mahasiswaService;
    this.minioService = minioService;
    this.lampiranService = lampiranService;
    this.petugasService = petugasService;
    this.disposisiService = disposisiService;
    this.mappingService = mappingService;
    this.suratKeluarService = suratKeluarService;
    this.mailService = new MailService();
    this.emailLogService = new EmailLogService(db);

    // Inisialisasi class-class hasil Extract Class
    this.notificationHelper = new NotificationHelper(
      this.mailService,
      this.emailLogService,
      this.petugasService,
    );
    this.statusHandler = new PengajuanStatusHandler(
      this.pengajuanService,
      this.progressService,
      this.petugasService,
      this.mappingService,
      this.notificationHelper,
    );
    this.overrideHandler = new PengajuanOverrideHandler(
      this.pengajuanService,
      this.progressService,
      this.petugasService,
      this.mappingService,
      this.notificationHelper,
    );
  }

  public async createPengajuanSurat(
    uuid: string,
    options: {
      tipe_suratId?: string;
      information?: string;
      listLampiran?: string;
    },
    set: any,
  ) {
    try {
      const key = options.tipe_suratId?.toLowerCase();
      const controllerName =
        this.controllerMap[key as keyof typeof this.controllerMap];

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
    set: any,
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
            ERole.ADMIN_DEPARTEMEN,
          );
          await this.pengajuanService.changeStatusById(
            result.id,
            Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
          );
          await this.progressService.create({
            idPengajuan: parseInt(result.id),
            role: ERole.ADMIN_DEPARTEMEN,
            status: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
            uuidTujuan: admin?.uuid,
          });
          if (admin?.uuid) {
            this.notificationHelper
              .notifyApproverByUuid(
                admin.uuid,
                {
                  subject: `Ada surat menunggu verifikasi (AK8) [Update]`,
                  html: `Dengan hormat, terdapat surat yang diperbarui dari ${
                    mahasiswa.user?.name || "Pemohon"
                  } yang menunggu persetujuan Bapak/Ibu selaku Admin Departemen. Pengajuan surat dapat dilihat pada link berikut : ${
                    process.env.FE_URL
                  }`,
                },
                parseInt(result.id),
              )
              .catch(() => {});
          }
          if (options.listLampiran) {
            await this.lampiranService.deleteLampiranBySuratMasuk(result.id);
            const urlArray: string[] = options.listLampiran.split(",");
            urlArray.forEach(async (url) => {
              await this.lampiranService.createLampiranSuratMasuk(
                result.id,
                url,
              );
            });
          }

          set.status = 200;
          return createResponse(
            set.status,
            "Pengajuan Surat updated successfully",
            result,
          );
        }
      }
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async uploadLampiran(body: any, set: any) {
    try {
      const proposalUpload = await this.minioService.uploadFile(
        body.file,
        "lampiran/",
      );

      if (!proposalUpload) {
        return createResponse(400, "Upload gagal - No result from Minio", "");
      }

      const data = {
        type: "file",
        filename: proposalUpload.nameReplace || proposalUpload,
        originalName: body.file.name,
        location: proposalUpload,
      };

      return createResponse(201, "Upload berhasil", data);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async deleteLampiran(location: string, set: any) {
    try {
      if (!location) {
        return createResponse(
          400,
          "Hapus gagal - location tidak ditemukan",
          "",
        );
      }

      const filename = location.replace(
        /^https?:\/\/[^/]+\/[^/]+\/(lampiran|signature)\//,
        "",
      );

      await this.minioService.deleteFile("lampiran", filename);

      return createResponse(200, "Lampiran berhasil dihapus", {
        type: "file",
        filename,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  // Delegasi ke PengajuanStatusHandler (Extract Class)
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
    set: any,
  ) {
    return this.statusHandler.changeStatusPengajuanSurat(
      idPengajuan,
      options,
      set,
    );
  }

  // Delegasi ke PengajuanOverrideHandler (Extract Class)
  public async overrideApproval(
    user: any,
    idPengajuan: number,
    body: { targetRole: number; action: "APPROVE" | "REJECT"; reason: string },
    set: any,
  ) {
    return this.overrideHandler.overrideApproval(user, idPengajuan, body, set);
  }

  // Delegate untuk backward compatibility (sebelumnya dipanggil langsung dari beberapa tempat)
  public async notifyApproverByUuid(
    uuid: string,
    content: { subject: string; html: string },
    pengajuanId?: number,
  ) {
    return this.notificationHelper.notifyApproverByUuid(
      uuid,
      content,
      pengajuanId,
    );
  }

  public async notifyMahasiswa(
    uuidMahasiswa: string,
    content: { subject: string; html: string },
    pengajuanId?: number,
  ) {
    return this.notificationHelper.notifyMahasiswa(
      uuidMahasiswa,
      content,
      pengajuanId,
    );
  }

  public async getAllPengajuanSurat(query: any, set: any) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const { pengajuan, total } = await this.pengajuanService.getAll(
        size,
        offset,
      );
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

  public async changeInformation(idPengajuan: number, body: any, set: any) {
    try {
      const result = await this.pengajuanService.changeInformationById(
        idPengajuan,
        JSON.stringify(body.information[0]),
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllPengajuanSuratByPemohonId(
    nim: string,
    query: any,
    set: any,
  ) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const { pengajuan, total } = await this.pengajuanService.getByNIMPemohon(
        nim,
        size,
        offset,
      );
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

  @WithAsyncLogging()
  public async getPengajuanSuratByPengajuanId(idPengajuan: number, set: any) {
    try {
      const result = await this.pengajuanService.getByIdPengajuan(idPengajuan);
      Logger.Log();
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getDashboardInformation(uuid: string, role: number, set: any) {
    try {
      if (role == ERole.ADMIN_DEPARTEMEN) {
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
        const { assigned, override, summary } =
          await this.pengajuanService.getAntrianTiapSuratWithOverride(
            uuid,
            departemenId,
            assignedStatuses,
            overrideStatuses,
          );
        return createResponse(200, "Success", { assigned, override, summary });
      }

      let getStatusFilter = MappingRole.get(role)?.dashboardFilter || [
        Status.ANTREAN,
      ];
      const result = await this.pengajuanService.getAntrianTiapSurat(
        uuid,
        getStatusFilter,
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
    set: any,
  ) {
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
            const { pengajuan, total } =
              await this.pengajuanService.getByStatusdanUUIDOrOverrideAdmin(
                uuid,
                departemenId,
                size,
                offset,
              );
            const lastPage = Math.ceil(total / size);
            return createResponse(200, "Success", pengajuan, {
              size,
              page,
              last_page: lastPage,
              total,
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

      const { pengajuan, total } =
        await this.pengajuanService.getByStatusdanUUID(
          status,
          uuid,
          size,
          offset,
          options.role,
        );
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

  public async getAllPengajuanSuratByRole(
    options: { role: number; tipe_surat?: string },
    query: any,
    set: any,
  ) {
    try {
      const { role, tipe_surat } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      let status: Status[] = [];
      switch (role) {
        case ERole.PEMOHON:
          status = [
            Status.MENUNGGU_VERIFIKASI_PEMOHON,
            Status.PERLU_DIREVISI_PEMOHON,
          ];
          break;
        case ERole.SUPERVISOR_AKADEMIK:
          status =
            tipe_surat == EMasterSurat.AK009
              ? [Status.MENUNGGU_PERSETUJUAN_SUPERVISOR_AKADEMIK]
              : [
                  Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
                  Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
                ];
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
          status =
            tipe_surat == EMasterSurat.AK009
              ? [Status.PENGAJUAN_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK]
              : [
                  Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
                  Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
                ];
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
        offset,
      );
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

  public async getAllHistorySuratByRole(
    uuid: string,
    options: { role: number },
    query: any,
    set: any,
  ) {
    try {
      const { role } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const excludeStatus = MappingRole.get(options.role)
        ?.historyExcludeStatus || [Status.ANTREAN];
      const { pengajuan, total } =
        await this.pengajuanService.getByExcludedStatus(
          uuid,
          excludeStatus,
          role,
          size,
          offset,
        );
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

  public async verifyBatch(
    options: {
      role: number;
      uuidTujuan: string[];
      idPengajuan: number[];
      keterangan?: string;
    },
    set: any,
  ) {
    try {
      const { idPengajuan } = options;
      for (const id of idPengajuan) {
        const statusDisetujui = MappingRole.get(
          options.role,
        )?.onStatusDisetujui;
        if (!statusDisetujui) {
          return createResponse(
            502,
            `ERROR | No 'Status Disetujui' for Enum ${ERole[options.role]}`,
          );
        }

        const pengajuan = await this.pengajuanService.getByIdPengajuan(id);
        if (pengajuan?.tipe_suratId === EMasterSurat.AK015) {
          if (options.role === ERole.SUPERVISOR_AKADEMIK) {
            await this.progressService.create({
              idPengajuan: id,
              role: options.role,
              status: statusDisetujui,
              keterangan: options.keterangan || "ok",
            });
            for (const uuid of options.uuidTujuan) {
              const pegawai = await this.petugasService.getPetugasByuuid(
                uuid.toString(),
              );
              if (pegawai) {
                await this.disposisiService.create(
                  id,
                  pegawai.nip,
                  options.keterangan,
                );
                await this.progressService.create({
                  idPengajuan: id,
                  role: pegawai!.user.HakAkses[0].roleRef.id,
                  status: Status.ANTREAN,
                });
              }
              await this.pengajuanService.changeStatusById(
                id,
                Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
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
    set: any,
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

  public async uploadTtdPegawai(
    uuid: string,
    options: { file: File },
    set: any,
  ) {
    if (!uuid) return createResponse(400, "UUID pegawai tidak ditemukan");
    if (!options.file) return createResponse(400, "File tidak ditemukan");

    let uploadedFile: { nameReplace: string } | null = null;

    try {
      const petugas = await this.petugasService.getPetugasByuuid(uuid);
      if (!petugas) return createResponse(404, "Pegawai tidak ditemukan");

      uploadedFile = await this.minioService.uploadFile(
        options.file,
        "signature/",
      );

      const existingTtd = await db.tandaTangan.findFirst({
        where: { uuid_user: petugas.uuid, is_active: true },
      });

      let result;
      if (!existingTtd) {
        result = await db.tandaTangan.create({
          data: {
            uuid_user: petugas.uuid,
            jabatan: petugas.jabatan,
            signature_url: uploadedFile.nameReplace,
            is_active: true,
          },
        });
      } else {
        await db.tandaTangan.updateMany({
          where: { uuid_user: petugas.uuid, is_active: true },
          data: { signature_url: uploadedFile.nameReplace },
        });
        result = await db.tandaTangan.findFirst({
          where: { uuid_user: petugas.uuid, is_active: true },
        });
      }

      set.status = 201;
      return createResponse(
        201,
        existingTtd
          ? "Tanda tangan berhasil diupdate"
          : "Tanda tangan berhasil diupload",
        result,
      );
    } catch (err: any) {
      if (uploadedFile) {
        try {
          await this.minioService.deleteFile(
            "signature",
            uploadedFile.nameReplace,
          );
        } catch (rollbackErr) {
          console.error("Failed to rollback file upload:", rollbackErr);
        }
      }
      return handleError(err, set);
    }
  }

  public async changeStateSurat(idPengajuan: number, body: any, set: any) {
    try {
      const result = await this.pengajuanService.changeStateSuratById(
        idPengajuan,
        JSON.stringify(body.state_surat),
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
    set: any,
  ) {
    try {
      const decryptedMessage = await decrypt_surat_id(idPengajuan);
      if (decryptedMessage == undefined) {
        return createResponse(500, "Fails to decrypt");
      }

      const result = await this.pengajuanService.getByIdPengajuan(
        parseInt(decryptedMessage),
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return createResponse(500, "Error: " + err.message, null);
    }
  }

  public async approvePengajuan(
    idSurat: number,
    options: { tipe_surat: string },
    set: any,
  ) {
    try {
      let role = 0;
      switch (options.tipe_surat) {
        case EMasterSurat.AK009:
          role = ERole.SUPERVISOR_AKADEMIK;
          break;
        case EMasterSurat.BEBAS_PERPUS:
          role = 11;
          break;
        case EMasterSurat.BEBAS_KEUANGAN:
          role = ERole.SUPERVISOR_SUMBERDAYA;
          break;
        case EMasterSurat.BEBAS_UPA:
          role = ERole.SUPERVISOR_SUMBERDAYA;
          break;
      }
      await this.pengajuanService.changeStatusById(idSurat, Status.DISETUJUI);
      await this.progressService.create({
        idPengajuan: idSurat,
        role,
        status: Status.DISETUJUI,
      });
      set.status = 201;
      return createResponse(set.status, "Pengajuan Berhasil Disetujui");
    } catch (err: any) {
      return handleError(err, set);
    }
  }
}
