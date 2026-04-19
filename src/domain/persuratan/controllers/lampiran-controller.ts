import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { KomentarService } from "../services/komentar-service";
import { LampiranService } from "../services/lampiran-service";
import { ProgressService } from "../services/progress-service";
import { PengajuanService } from "../services/pengajuan-surat-service";

export class LampiranController {
  private lampiranService: LampiranService;
  private progressService: ProgressService;
  private pengajuanService: PengajuanService;

  constructor(
    lampiranService: LampiranService,
    progressService: ProgressService,
    pengajuanService: PengajuanService,
  ) {
    this.lampiranService = lampiranService;
    this.progressService = progressService;
    this.pengajuanService = pengajuanService;
  }

  public async createLampiranSuratMasuk(
    id: number,
    options: { link_lampiran: string },
    set: any,
  ) {
    try {
      const result = await this.lampiranService.createLampiranSuratMasuk(
        id,
        options.link_lampiran,
      );

      if (result) {
        // change status surat untuk ak15
        await this.pengajuanService.changeStatusById(
          id,
          Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
        );
        await this.progressService.create({
          idPengajuan: id,
          role: 1,
          status: Status.DISETUJUI_PEMOHON,
        });
        await this.progressService.create({
          idPengajuan: id,
          role: 2,
          status: Status.ANTREAN,
        });
      }

      set.status = 201;
      return createResponse(201, "Lampiran created successfully", result);
    } catch (err: any) {
      console.log(err);
      return handleError(err, set);
    }
  }
}
