import { Status } from "@prisma/client";
import { createResponse } from "../../../utils/responseHelper";
import { SuratKeluarService } from "../services/surat-keluar-service";
import { ProgressService } from "../services/progress-service";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { LampiranService } from "../services/lampiran-service";
import { DocumentService } from "../services/document-service";
import { ERole } from "../../../utils/enumRole";

export class SuratKeluarStatusHandler {
  constructor(
    private readonly suratKeluarService: SuratKeluarService,
    private readonly progressService: ProgressService,
    private readonly suratMasukService: PengajuanService,
    private readonly lampiranService: LampiranService,
    private readonly documentService: DocumentService,
  ) {}

  // Extract Method: sebelumnya switch role → Status[] ini duplikat di 3 method berbeda
  public getStatusByRole(role: number): Status[] {
    switch (role) {
      case 2:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
          Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
        ];
      case 3:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
          Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
        ];
      case 5:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_DEKAN,
          Status.PERLU_DIREVISI_DEKAN,
        ];
      case 6:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
          Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
        ];
      case 7:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
          Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
        ];
      case 8:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU,
          Status.PERLU_DIREVISI_MANAJER_TU,
        ];
      case ERole.PETUGAS_AKADEMIK:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
          Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
        ];
      case 27:
        return [
          Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
          Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
        ];
      case 10:
        return [Status.PENOMORAN];
      default:
        return [Status.ANTREAN];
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
    set: any,
  ) {
    try {
      const suratKeluar = await this.suratKeluarService.getById(idPengajuan);
      if (!suratKeluar) {
        return createResponse(404, "Surat keluar tidak ditemukan");
      }

      switch (options.status) {
        case Status.DISETUJUI:
          const approveResult = await this.handleDisetujui(idPengajuan, suratKeluar, options);
          if (approveResult) return approveResult;
          break;

        case Status.DITOLAK:
          const rejectResult = await this.handleDitolak(idPengajuan, suratKeluar, options);
          if (rejectResult) return rejectResult;
          break;
      }

      await this.handleLampiranUpdate(idPengajuan, options);
      await this.handleDocxConversion(idPengajuan, options);

      set.status = 200;
      return createResponse(set.status, "Status telah diubah");
    } catch (err: any) {
      console.error("Error in changeStatusPengajuanSurat:", err);
      throw err;
    }
  }

  // Extract Method: handle kasus DISETUJUI
  private async handleDisetujui(
    idPengajuan: number,
    suratKeluar: any,
    options: {
      role: number;
      keterangan?: string;
      roleTujuan?: number;
      isDocx?: boolean;
    },
  ) {
    let nextStatusSuratMasuk: Status;
    let nextStatusSuratKeluar: Status;
    let progressStatus: Status = Status.ANTREAN;

    switch (options.roleTujuan) {
      case 8:
        nextStatusSuratMasuk = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU;
        nextStatusSuratKeluar = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU;
        progressStatus = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_MANAJER_TU;
        break;
      case 6:
        nextStatusSuratMasuk = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1;
        nextStatusSuratKeluar = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1;
        progressStatus = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1;
        break;
      case 10:
        nextStatusSuratMasuk = Status.PENOMORAN;
        nextStatusSuratKeluar = Status.PENOMORAN;
        progressStatus = Status.PENOMORAN;
        break;
      case 2:
        nextStatusSuratMasuk = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK;
        nextStatusSuratKeluar = Status.SURAT_KELUAR_MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK;
        break;
      case 9:
        nextStatusSuratMasuk = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
        nextStatusSuratKeluar = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
        break;
      default:
        return createResponse(400, `Role tujuan ${options.roleTujuan} tidak valid untuk approval`);
    }

    await this.suratMasukService.changeStatusById(suratKeluar.surat_masuk_id!, nextStatusSuratMasuk);
    await this.suratKeluarService.changeStatus(idPengajuan, nextStatusSuratKeluar);

    const currentRoleApprovedStatus = this.getApprovedStatusByRole(options.role);

    await this.progressService.createProgresSuratKeluar({
      idPengajuan,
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

    if (options.roleTujuan) {
      await this.progressService.createProgresSuratKeluar({
        idPengajuan,
        role: options.roleTujuan,
        status: progressStatus,
      });
      await this.progressService.create({
        idPengajuan: suratKeluar.surat_masuk_id!,
        role: options.roleTujuan,
        status: progressStatus,
      });
    }
  }

  // Extract Method: handle kasus DITOLAK
  private async handleDitolak(
    idPengajuan: number,
    suratKeluar: any,
    options: {
      role: number;
      keterangan?: string;
      roleTujuan?: number;
    },
  ) {
    let rejectStatusSuratMasuk: Status;
    let rejectStatusSuratKeluar: Status;

    switch (options.roleTujuan) {
      case 8:
        rejectStatusSuratMasuk = Status.PERLU_DIREVISI_MANAJER_TU;
        rejectStatusSuratKeluar = Status.PERLU_DIREVISI_MANAJER_TU;
        break;
      case 1:
        rejectStatusSuratMasuk = Status.DITOLAK;
        rejectStatusSuratKeluar = Status.DITOLAK;
        break;
      case 2:
        rejectStatusSuratMasuk = Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK;
        rejectStatusSuratKeluar = Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK;
        break;
      case 9:
        rejectStatusSuratMasuk = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
        rejectStatusSuratKeluar = Status.PERLU_DIREVISI_PETUGAS_AKADEMIK;
        break;
      case 10:
        rejectStatusSuratMasuk = Status.PENOMORAN;
        rejectStatusSuratKeluar = Status.PENOMORAN;
        break;
      default:
        return createResponse(400, `Role tujuan ${options.roleTujuan} tidak valid untuk rejection`);
    }

    await this.suratMasukService.changeStatusById(suratKeluar.surat_masuk_id!, rejectStatusSuratMasuk);
    await this.suratKeluarService.changeStatus(idPengajuan, rejectStatusSuratKeluar);

    await this.progressService.createProgresSuratKeluar({
      idPengajuan,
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
  }

  // Extract Method: mapping role ke status disetujuinya
  private getApprovedStatusByRole(role: number): Status {
    switch (role) {
      case 2: return Status.DISETUJUI_SUPERVISOR_AKADEMIK;
      case 8: return Status.DISETUJUI_MANAJER_TU;
      case 6: return Status.DISETUJUI_WAKIL_DEKAN_1;
      case 9: return Status.DISETUJUI_PETUGAS_AKADEMIK;
      case 27: return Status.DISETUJUI_SUPERVISOR_SUMBERDAYA;
      default: return Status.DISETUJUI;
    }
  }

  // Extract Method: handle update lampiran
  private async handleLampiranUpdate(idPengajuan: number, options: { listLampiran?: string }) {
    if (!options.listLampiran) return;
    await this.lampiranService.deleteLampiranBySuratKeluar(idPengajuan);
    const urlArray: string[] = options.listLampiran.split(",");
    for (const url of urlArray) {
      await this.lampiranService.createLampiranSuratKeluar(idPengajuan, url);
    }
  }

  // Extract Method: handle konversi DOCX ke PDF
  private async handleDocxConversion(
    idPengajuan: number,
    options: { role: number; isDocx?: boolean },
  ) {
    if (options.role !== 2) return;
    const updatedSuratKeluar = await this.suratKeluarService.getById(idPengajuan);
    if (!updatedSuratKeluar?.Lampiran) return;

    for (const lampiran of updatedSuratKeluar.Lampiran) {
      if (lampiran.link_lampiran.endsWith(".docx")) {
        try {
          const pdfBuffer = await this.documentService.convertDocxToPDFFileByLink(
            lampiran.link_lampiran,
          );
          const fileName =
            lampiran.link_lampiran.replace(/\.docx$/, ".pdf").split("/").pop() || "converted.pdf";
          const pdfFile = new File(
            [pdfBuffer instanceof Buffer ? new Uint8Array(pdfBuffer) : pdfBuffer],
            fileName,
            { type: "application/pdf" },
          );
          // upload logic here if needed
        } catch (error) {
          console.error("Error converting DOCX to PDF:", error);
        }
      }
    }
  }
}
