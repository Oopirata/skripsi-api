import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { ProgressService } from "../services/progress.service";
import { MahasiswaService } from "../services/mahasiswa-service";
import { SuratKeluarService } from "../services/surat-keluar-service";
import { DisposisiService } from "../services/disposisi-service";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { stat } from "node:fs";
import { inferBodyReference } from "elysia/dist/sucrose";
import { LampiranService } from "../services/lampiran-service";
import { DocumentService } from "../services/document-service";
import { GCSUploadService } from "../services/s3-client-service";
import { ERole } from "../../../utils/enumRole";

export class SuratKeluarController {
  private suratKeluarService: SuratKeluarService;
  private progressService: ProgressService;
  private mahasiswaService: MahasiswaService;
  private disposisiService: DisposisiService;
  private lampiranService: LampiranService;
  private suratMasukService: PengajuanService;
  private documentService: DocumentService;
  // private s3Service: GCSUploadService;

  constructor(
    suratKeluarService: SuratKeluarService,
    progressService: ProgressService,
    mahasiswaService: MahasiswaService,
    disposisiService: DisposisiService,
    pengajuanService: PengajuanService,
    lampiranService: LampiranService,
    documentService: DocumentService
    // s3Service: GCSUploadService
  ) {
    this.suratKeluarService = suratKeluarService;
    this.progressService = progressService;
    this.mahasiswaService = mahasiswaService;
    this.disposisiService = disposisiService;
    this.suratMasukService = pengajuanService;
    this.lampiranService = lampiranService;
    this.documentService = documentService;
    // this.s3Service = s3Service;
  }

  public async getAllCountSuratMasukSuratKeluar(set: any) {
    try {
      const result =
        await this.suratKeluarService.getAllCountSuratMasukSuratKeluar();
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async createSuratKeluar(
    options: {
      no_surat: string;
      tanggal_surat: string;
      lampiran: string;
      hal: string;
      tujuan_surat: string;
      isi_surat: string;
      tembusan: string[];
      pemberi_tanda_tangan: string;
      id_surat_masuk: number;
      listLampiran?: string;
    },
    set: any
  ) {
    try {
      const data = {
        nomor_surat: options.no_surat,
        lampiran: options.lampiran,
        hal: options.hal,
        tanggal_surat: new Date(options.tanggal_surat),
        tujuan_surat: options.tujuan_surat,
        isi_surat: options.isi_surat,
        tembusan: options.tembusan,
        ttd_id: options.pemberi_tanda_tangan,
        surat_masuk_id: options.id_surat_masuk,
        status: Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
      };

      const result = await this.suratKeluarService.create(data);
      if (result) {
        // update surat masuk status
        await this.suratMasukService.changeStatusById(
          options.id_surat_masuk,
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK
        );
        // hardcoded
        //petugas akademik
        // tambahkan status surat keluar disetujui
        await this.progressService.createProgresSuratKeluar({
          idPengajuan: result.id,
          role: ERole.PETUGAS_AKADEMIK,
          status: Status.DISETUJUI,
        });
        await this.progressService.create({
          idPengajuan: options.id_surat_masuk,
          role: ERole.PETUGAS_AKADEMIK,
          status: Status.DISETUJUI,
        });
        // ke spv
        await this.progressService.createProgresSuratKeluar({
          idPengajuan: result.id,
          role: ERole.SUPERVISOR_AKADEMIK,
          status: Status.ANTREAN,
        });
        await this.progressService.create({
          idPengajuan: options.id_surat_masuk,
          role: ERole.SUPERVISOR_AKADEMIK,
          status: Status.ANTREAN,
        });

        if (options.listLampiran) {
          const urlArray: string[] = options.listLampiran.split(",");
          urlArray.forEach(async (url) => {
            await this.lampiranService.createLampiranSuratKeluar(
              result.id,
              url
            );
          });
        }
      }
      set.status = 201;

      return createResponse(
        set.status,
        "Pengajuan Surat created successfully",
        result
      );
    } catch (err: any) {
      console.log(err);
      return createResponse(500, "Error: " + err);
    }
  }

  public async getAllSuratKeluar(query: any, set: any) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;
      const { surat, total } = await this.suratKeluarService.getAll(
        size,
        offset
      );
      const resultTotal = total;
      const lastPage = Math.ceil(resultTotal / size);
      return createResponse(200, "Success", surat, {
        size: size,
        page: page,
        last_page: lastPage,
        total: resultTotal,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllSuratKeluarByRole(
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
      let status: Status[] = [];

      switch (role) {
        case 2:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
          ];
          break;
        case 3:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
            Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
          ];
          break;
        case 5:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_DEKAN,
            Status.PERLU_DIREVISI_DEKAN,
          ];
          break;
        case 6:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
          ];
          break;
        case 7:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
          ];
          break;
        case 8:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU,
            Status.PERLU_DIREVISI_MANAJER_TU,
          ];
          break;
        case ERole.PETUGAS_AKADEMIK:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
            Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
          ];
          break;
        case 27:
          status = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
          ];
          break;
        case 10:
          status = [Status.PENOMORAN];
          break;
        default:
          status = [Status.ANTREAN];
          break;
      }

      const { pengajuan, total } = await this.suratKeluarService.getByStatus(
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
      let excludeStatus: Status[] = [];

      switch (role) {
        case 2:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
          ];
          break;
        case 3:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
            Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
          ];
          break;
        case 5:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_DEKAN,
            Status.PERLU_DIREVISI_DEKAN,
          ];
          break;
        case 6:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
          ];
          break;
        case 7:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
          ];
          break;
        case 8:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU,
            Status.PERLU_DIREVISI_MANAJER_TU,
          ];
          break;
        case ERole.PETUGAS_AKADEMIK:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
            Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
          ];
          break;
        case 27:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
          ];
          break;
        case 10:
          excludeStatus = [Status.PENOMORAN];
          break;
        default:
          excludeStatus = [Status.ANTREAN];
          break;
      }

      const { pengajuan, total } =
        await this.suratKeluarService.getByExcludedStatus(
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

  public async getSuratKeluarByid(idSurat: number, set: any) {
    try {
      const result = await this.suratKeluarService.getById(idSurat);
      if (result) {
        return createResponse(200, "Success", result);
      } else {
        return createResponse(404, "Not Found");
      }
    } catch (err: any) {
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
      listLampiran?: string;
      isDocx?: boolean;
    },
    set: any
  ) {
    try {
      const suratKeluar = await this.suratKeluarService.getById(idPengajuan);
      if (!suratKeluar) {
        return createResponse(404, "Surat keluar tidak ditemukan");
      }

      switch (options.status) {
        case Status.DISETUJUI:
          // Tentukan status berdasarkan roleTujuan
          let nextStatusSuratMasuk: Status;
          let nextStatusSuratKeluar: Status;
          let progressStatus: Status = Status.ANTREAN; // Default untuk role tujuan

          switch (options.roleTujuan) {
            case 8: // ke MTU
              nextStatusSuratMasuk =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU;
              nextStatusSuratKeluar =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU;
              progressStatus =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU; // Tambahkan ini
              break;
            case 6: // ke WD1
              nextStatusSuratMasuk =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1;
              nextStatusSuratKeluar =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1;
              progressStatus =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1; // Tambahkan ini
              break;
            case 10: // ke UPA (penomoran)
              nextStatusSuratMasuk = Status.PENOMORAN;
              nextStatusSuratKeluar = Status.PENOMORAN;
              progressStatus = Status.PENOMORAN;
              break;

              // Handle digital signature untuk role 10
              if (options.isDocx && suratKeluar.Lampiran) {
                const pdfLampiran = suratKeluar.Lampiran.find((lampiran) =>
                  lampiran.link_lampiran.endsWith(".pdf")
                );
                if (pdfLampiran) {
                  try {
                    const pdfBuffer =
                      await this.documentService.getPDFFileByLink(
                        pdfLampiran.link_lampiran
                      );
                    const signedPdfBuffer =
                      await this.documentService.addQRCodeSignature(pdfBuffer, {
                        signerName: suratKeluar?.pemberi_ttd?.nip || "Unknown",
                        signerTitle:
                          suratKeluar?.pemberi_ttd?.jabatan || "Unknown",
                        signDate: new Date().toISOString(),
                        reason: "Approved",
                        location: "Office",
                        documentId:
                          suratKeluar.surat_masuk_id?.toString() || "",
                      });
                    // File processing logic here (commented out as per original)
                  } catch (error) {
                    console.error("Error processing digital signature:", error);
                  }
                }
              }
              break;
            case 2: // ke SPV Akademik
              nextStatusSuratMasuk =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK;
              nextStatusSuratKeluar =
                Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK;
              break;
            case 9: // ke Petugas Akademik (revisi)
              nextStatusSuratMasuk = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
              nextStatusSuratKeluar = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
              break;
            default:
              return createResponse(
                400,
                `Role tujuan ${options.roleTujuan} tidak valid untuk approval`
              );
          }

          // Update status surat masuk dan surat keluar
          await this.suratMasukService.changeStatusById(
            suratKeluar.surat_masuk_id!,
            nextStatusSuratMasuk
          );
          await this.suratKeluarService.changeStatus(
            idPengajuan,
            nextStatusSuratKeluar
          );

          // Tentukan status disetujui berdasarkan role saat ini
          let currentRoleApprovedStatus: Status;
          switch (options.role) {
            case 2:
              currentRoleApprovedStatus = Status.DISETUJUI_SUPERVISOR_AKADEMIK;
              break;
            case 8:
              currentRoleApprovedStatus = Status.DISETUJUI_MANAJER_TU;
              break;
            case 6:
              currentRoleApprovedStatus = Status.DISETUJUI_WAKIL_DEKAN_1;
              break;
            case 9:
              currentRoleApprovedStatus = Status.DISETUJUI_PETUGAS_AKADEMIK;
              break;
            case 27:
              currentRoleApprovedStatus =
                Status.DISETUJUI_SUPERVISOR_SUMBERDAYA;
              break;
            default:
              currentRoleApprovedStatus = Status.DISETUJUI;
              break;
          }

          // Create progress untuk role saat ini (approval)
          await this.progressService.createProgresSuratKeluar({
            idPengajuan: idPengajuan,
            role: options.role,
            status: currentRoleApprovedStatus,
            keterangan: options.keterangan,
          });

          await this.progressService.create({
            idPengajuan: suratKeluar.surat_masuk_id!,
            role: options.role,
            status: currentRoleApprovedStatus,
            keterangan: options.keterangan,
          });

          // Create progress untuk role tujuan (next step)
          if (options.roleTujuan) {
            await this.progressService.createProgresSuratKeluar({
              idPengajuan: idPengajuan,
              role: options.roleTujuan,
              status: progressStatus,
            });

            await this.progressService.create({
              idPengajuan: suratKeluar.surat_masuk_id!,
              role: options.roleTujuan,
              status: progressStatus,
            });
          }

          break;

        case Status.DITOLAK:
          // Tentukan kemana surat dikembalikan berdasarkan roleTujuan
          let rejectStatusSuratMasuk: Status;
          let rejectStatusSuratKeluar: Status;

          switch (options.roleTujuan) {
            case 8: // ditolak ke MTU
              rejectStatusSuratMasuk = Status.PERLU_DIREVISI_MANAJER_TU;
              rejectStatusSuratKeluar = Status.PERLU_DIREVISI_MANAJER_TU;
              break;
            case 1: // ditolak ke mahasiswa
              rejectStatusSuratMasuk = Status.DITOLAK;
              rejectStatusSuratKeluar = Status.DITOLAK;
              break;
            case 2: // ditolak ke SPV Akademik
              rejectStatusSuratMasuk =
                Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK;
              rejectStatusSuratKeluar =
                Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK;
              break;
            case 9: // ditolak ke Petugas Akademik
              rejectStatusSuratMasuk = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
              rejectStatusSuratKeluar = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
              break;
            case 10: // ditolak tapi tetap ke UPA (edge case)
              rejectStatusSuratMasuk = Status.PENOMORAN;
              rejectStatusSuratKeluar = Status.PENOMORAN;
              break;
            default:
              return createResponse(
                400,
                `Role tujuan ${options.roleTujuan} tidak valid untuk rejection`
              );
          }

          // Update status
          await this.suratMasukService.changeStatusById(
            suratKeluar.surat_masuk_id!,
            rejectStatusSuratMasuk
          );
          await this.suratKeluarService.changeStatus(
            idPengajuan,
            rejectStatusSuratKeluar
          );

          // Create progress untuk penolakan
          await this.progressService.createProgresSuratKeluar({
            idPengajuan: idPengajuan,
            role: options.role,
            status: Status.DITOLAK,
            keterangan: options.keterangan,
          });

          await this.progressService.create({
            idPengajuan: suratKeluar.surat_masuk_id!,
            role: options.role,
            status: Status.DITOLAK,
            keterangan: options.keterangan,
          });

          break;
      }

      // Handle lampiran updates (di luar switch untuk efisiensi)
      if (options.listLampiran) {
        // Hapus lampiran lama
        await this.lampiranService.deleteLampiranBySuratKeluar(idPengajuan);

        // Tambah lampiran baru
        const urlArray: string[] = options.listLampiran.split(",");
        for (const url of urlArray) {
          await this.lampiranService.createLampiranSuratKeluar(
            idPengajuan,
            url
          );
        }
      }

      // Handle DOCX to PDF conversion untuk SPV Akademik (role 2)
      if (options.role === 2) {
        const updatedSuratKeluar = await this.suratKeluarService.getById(
          idPengajuan
        );
        if (updatedSuratKeluar?.Lampiran) {
          for (const lampiran of updatedSuratKeluar.Lampiran) {
            if (lampiran.link_lampiran.endsWith(".docx")) {
              try {
                const pdfBuffer =
                  await this.documentService.convertDocxToPDFFileByLink(
                    lampiran.link_lampiran
                  );
                const fileName =
                  lampiran.link_lampiran
                    .replace(/\.docx$/, ".pdf")
                    .split("/")
                    .pop() || "converted.pdf";

                const pdfFile = new File(
                  [
                    pdfBuffer instanceof Buffer
                      ? new Uint8Array(pdfBuffer)
                      : pdfBuffer,
                  ],
                  fileName,
                  { type: "application/pdf" }
                );

                // File upload logic here (commented out as per original)
                // await this.lampiranService.createLampiranSuratKeluar(idPengajuan, uploadedUrl);
              } catch (error) {
                console.error("Error converting DOCX to PDF:", error);
              }
            }
          }
        }
      }

      set.status = 200;
      return createResponse(set.status, "Status telah diubah");
    } catch (err: any) {
      console.error("Error in changeStatusPengajuanSurat:", err);
      return handleError(err, set);
    }
  }

  public async giveNomorSurat(
    idSurat: number,
    options: { nomorSurat: string; keterangan?: string; isDocx?: boolean },
    set: any
  ) {
    try {
      await this.suratKeluarService.changeNomorSurat(
        idSurat,
        options.nomorSurat
      );
      await this.suratKeluarService.changeStatus(idSurat, Status.DISETUJUI);
      await this.progressService.createProgresSuratKeluar({
        idPengajuan: idSurat,
        role: ERole.UPA,
        status: Status.DISETUJUI,
        keterangan: options.keterangan,
      });

      // berikan status selesai juga di surat masuk
      const suratKeluar = await this.suratKeluarService.getById(idSurat);
      if (suratKeluar) {
        await this.progressService.create({
          idPengajuan: suratKeluar.surat_masuk_id!,
          role: ERole.UPA,
          status: Status.DISETUJUI,
          keterangan: options.keterangan,
        });
        await this.suratMasukService.changeStatusById(
          suratKeluar.surat_masuk_id!,
          Status.DISETUJUI
        );
      }

      // jika isDocx (pdf sebenernarnya) berarti kita perlu  memberikan nomor ke setiap lampiran pdf  di surat keluar
      if (options.isDocx) {
        const suratKeluar = await this.suratKeluarService.getById(idSurat);
        if (suratKeluar && suratKeluar.Lampiran) {
          suratKeluar.Lampiran.forEach(async (lampiran) => {
            if (lampiran.link_lampiran.endsWith(".pdf")) {
              const pdfBuffer =
                await this.documentService.addNomorToPDFFileByLink(
                  lampiran.link_lampiran,
                  options.nomorSurat
                );
              // Convert Buffer/ArrayBuffer to File object
              const fileName =
                lampiran.link_lampiran
                  .replace(/\.pdf$/, "_with_number.pdf")
                  .split("/")
                  .pop() || "converted_with_number.pdf";
              const pdfFile = new File(
                [
                  pdfBuffer instanceof Buffer
                    ? new Uint8Array(pdfBuffer)
                    : pdfBuffer,
                ],
                fileName,
                { type: "application/pdf" }
              );
              // upload pdfFile to storage
              // const proposalUpload = await this.s3Service.uploadFile(
              //   pdfFile,
              //   "surat_keluar",
              //   (progress) =>
              //     console.log(
              //       `Surat Keluar upload progress: ${progress.toFixed(2)}%`
              //     )
              // );

              // await this.lampiranService.createLampiranSuratKeluar(
              //   idSurat,
              //   proposalUpload.location
              // );
            }
          });
        }
      }

      set.status = 201;
      return createResponse(set.status, "Nomor Surat berhasil diberikan");
    } catch (err: any) {
      console.log(err);
      return handleError(err, set);
    }
  }

  public async getAllPengajuanSurat(query: any, set: any) {
    try {
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      const { pengajuan, total } = await this.suratKeluarService.getAll(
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
      const result = await this.suratMasukService.changeInformationById(
        idPengajuan,
        body
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async changeIsiSuratKeluar(idPengajuan: number, body: any, set: any) {
    try {
      const result = await this.suratKeluarService.updateSuratKeluar(
        idPengajuan,
        body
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

      const { pengajuan, total } = await this.suratMasukService.getByNIMPemohon(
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
      return handleError(err, set);
    }
  }

  public async getDashboardInformation(role: number, set: any) {
    try {
      let excludeStatus: Status[] = [];

      switch (role) {
        case 2:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
          ];
          break;
        case 3:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
            Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
          ];
          break;
        case 5:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_DEKAN,
            Status.PERLU_DIREVISI_DEKAN,
          ];
          break;
        case 6:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
          ];
          break;
        case 7:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
            Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
          ];
          break;
        case 8:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU,
            Status.PERLU_DIREVISI_MANAJER_TU,
          ];
          break;
        case 9:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
            Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
          ];
          break;
        case 27:
          excludeStatus = [
            Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
          ];
          break;
        case 10:
          excludeStatus = [Status.PENOMORAN];
          break;
        default:
          excludeStatus = [Status.ANTREAN];
          break;
      }

      const result = await this.suratKeluarService.getAntrianTiapSurat(
        excludeStatus
      );
      return createResponse(200, "Success", result);
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async deleteSuratKeluar(idSurat: number, set: any) {
    try {
      const suratKeluar = await this.suratKeluarService.getById(idSurat);
      if (suratKeluar) {
        await this.suratMasukService.changeStatusById(
          suratKeluar?.surat_masuk_id!,
          Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK
        );
        await this.progressService.create({
          idPengajuan: suratKeluar?.surat_masuk_id!,
          role: ERole.PETUGAS_AKADEMIK,
          status: Status.DITOLAK,
          keterangan: "Surat Keluar telah dihapus",
        });
        await this.progressService.create({
          idPengajuan: suratKeluar?.surat_masuk_id!,
          role: ERole.PETUGAS_AKADEMIK,
          status: Status.ANTREAN,
        });
        await this.suratKeluarService.deleteById(idSurat);
      }

      return createResponse(200, "Success");
    } catch (err: any) {
      console.log(err);
      return handleError(err, set);
    }
  }

  public async extractDocxData(context: any) {
    try {
      const id = parseInt(context.params.id);

      if (isNaN(id)) {
        return createResponse(400, "Invalid ID format", null);
      }

      console.log("Controller received ID:", id);

      // Call service method
      return await this.suratKeluarService.extractDocxData(id, context.set);
    } catch (error) {
      console.error("Controller error in extractDocxData:", error);
      return createResponse(500, "Internal server error", null);
    }
  }
}
