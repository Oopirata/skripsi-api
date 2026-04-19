import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { ProgressService } from "../services/progress-service";
import { MahasiswaService } from "../services/mahasiswa-service";
import { SuratKeluarService } from "../services/surat-keluar-service";
import { DisposisiService } from "../services/disposisi-service";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { LampiranService } from "../services/lampiran-service";
import { DocumentService } from "../services/document-service";
import { ERole } from "../../../utils/enumRole";

// Extract Class result
import { SuratKeluarStatusHandler } from "./surat-keluar-status-handler";

export class SuratKeluarController {
  private suratKeluarService: SuratKeluarService;
  private progressService: ProgressService;
  private mahasiswaService: MahasiswaService;
  private disposisiService: DisposisiService;
  private lampiranService: LampiranService;
  private suratMasukService: PengajuanService;
  private documentService: DocumentService;

  // Extract Class: delegasi status handling ke class baru
  private statusHandler: SuratKeluarStatusHandler;

  constructor(
    suratKeluarService: SuratKeluarService,
    progressService: ProgressService,
    mahasiswaService: MahasiswaService,
    disposisiService: DisposisiService,
    pengajuanService: PengajuanService,
    lampiranService: LampiranService,
    documentService: DocumentService,
  ) {
    this.suratKeluarService = suratKeluarService;
    this.progressService = progressService;
    this.mahasiswaService = mahasiswaService;
    this.disposisiService = disposisiService;
    this.suratMasukService = pengajuanService;
    this.lampiranService = lampiranService;
    this.documentService = documentService;

    // Inisialisasi handler hasil Extract Class
    this.statusHandler = new SuratKeluarStatusHandler(
      this.suratKeluarService,
      this.progressService,
      this.suratMasukService,
      this.lampiranService,
      this.documentService,
    );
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
    set: any,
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
        await this.suratMasukService.changeStatusById(
          options.id_surat_masuk,
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
        );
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
              url,
            );
          });
        }
      }
      set.status = 201;
      return createResponse(
        set.status,
        "Pengajuan Surat created successfully",
        result,
      );
    } catch (err: any) {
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
        offset,
      );
      const lastPage = Math.ceil(total / size);
      return createResponse(200, "Success", surat, {
        size,
        page,
        last_page: lastPage,
        total,
      });
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async getAllSuratKeluarByRole(
    options: { role: number },
    query: any,
    set: any,
  ) {
    try {
      const { role } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      // Gunakan Extract Method dari statusHandler — sebelumnya duplikat dengan getAllHistorySuratByRole & getDashboardInformation
      const status = this.statusHandler.getStatusByRole(role);

      const { pengajuan, total } = await this.suratKeluarService.getByStatus(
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
    options: { role: number },
    query: any,
    set: any,
  ) {
    try {
      const { role } = options;
      const page = parseInt(query.page as string, 10) || 1;
      const size = parseInt(query.size as string, 10) || 10;
      const offset = (page - 1) * size;

      // Gunakan Extract Method dari statusHandler — sebelumnya duplikat dengan getAllSuratKeluarByRole & getDashboardInformation
      const excludeStatus = this.statusHandler.getStatusByRole(role);

      const { pengajuan, total } =
        await this.suratKeluarService.getByExcludedStatus(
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

  public async getSuratKeluarByid(idSurat: number, set: any) {
    try {
      const result = await this.suratKeluarService.getById(idSurat);
      return result
        ? createResponse(200, "Success", result)
        : createResponse(404, "Not Found");
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  // Delegasi ke SuratKeluarStatusHandler (Extract Class)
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
    set: any,
  ) {
    try {
      return await this.statusHandler.changeStatusPengajuanSurat(
        idPengajuan,
        options,
        set,
      );
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  public async giveNomorSurat(
    idSurat: number,
    options: { nomorSurat: string; keterangan?: string; isDocx?: boolean },
    set: any,
  ) {
    try {
      await this.suratKeluarService.changeNomorSurat(
        idSurat,
        options.nomorSurat,
      );
      await this.suratKeluarService.changeStatus(idSurat, Status.DISETUJUI);
      await this.progressService.createProgresSuratKeluar({
        idPengajuan: idSurat,
        role: ERole.UPA,
        status: Status.DISETUJUI,
        keterangan: options.keterangan,
      });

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
          Status.DISETUJUI,
        );
      }

      if (options.isDocx) {
        const suratKeluarFull = await this.suratKeluarService.getById(idSurat);
        if (suratKeluarFull && suratKeluarFull.Lampiran) {
          suratKeluarFull.Lampiran.forEach(async (lampiran) => {
            if (lampiran.link_lampiran.endsWith(".pdf")) {
              const pdfBuffer =
                await this.documentService.addNomorToPDFFileByLink(
                  lampiran.link_lampiran,
                  options.nomorSurat,
                );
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
                { type: "application/pdf" },
              );
            }
          });
        }
      }

      set.status = 201;
      return createResponse(set.status, "Nomor Surat berhasil diberikan");
    } catch (err: any) {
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
      const result = await this.suratMasukService.changeInformationById(
        idPengajuan,
        body,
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
        body,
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
      const { pengajuan, total } = await this.suratMasukService.getByNIMPemohon(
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

  public async getDashboardInformation(role: number, set: any) {
    try {
      // Gunakan Extract Method dari statusHandler — sebelumnya duplikat dengan getAllSuratKeluarByRole & getAllHistorySuratByRole
      const excludeStatus = this.statusHandler.getStatusByRole(role);
      const result =
        await this.suratKeluarService.getAntrianTiapSurat(excludeStatus);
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
          Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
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
      return handleError(err, set);
    }
  }

  public async extractDocxData(context: any) {
    try {
      const id = parseInt(context.params.id);
      if (isNaN(id)) {
        return createResponse(400, "Invalid ID format", null);
      }
      return await this.suratKeluarService.extractDocxData(id, context.set);
    } catch (error) {
      return createResponse(500, "Internal server error", null);
    }
  }
}
