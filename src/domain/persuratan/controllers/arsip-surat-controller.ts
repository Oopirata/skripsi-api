import {
  ArsipSuratService,
  ArsipFilterParams,
} from "../services/arsip-surat-service";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { Status } from "@prisma/client";

export class ArsipSuratController {
  constructor(private arsipSuratService: ArsipSuratService) {}

  // Method untuk menangani request GET ke endpoint arsip
  public async handleGetAllArsipSurat({
    query,
    set,
  }: {
    query: any;
    set: any;
  }) {
    try {
      const filters: ArsipFilterParams = {
        nama_pemohon: query.nama_pemohon as string | undefined,
        nim_pemohon: query.nim_pemohon as string | undefined,
        tanggal_mulai: query.tanggal_mulai as string | undefined,
        tanggal_selesai: query.tanggal_selesai as string | undefined,
        tipe_suratId: query.tipe_suratId as string | undefined,
        departemen: query.departemen as string | undefined,
        page: query.page ? parseInt(query.page as string, 10) : undefined,
        per_page: query.per_page
          ? parseInt(query.per_page as string, 10)
          : undefined,
      };

      if (query.status && typeof query.status === "string") {
        filters.status = query.status.split(",") as Status[];
      } else if (Array.isArray(query.status)) {
        filters.status = query.status as Status[];
      } else {
      }

      const result = await this.arsipSuratService.getAllArsipSurat(filters);

      return createResponse(
        200,
        "Data arsip surat berhasil diambil",
        result.data,
        set,
        result.pagination
      );
    } catch (error: any) {
      console.error("Error di ArsipSuratController:", error);
      return handleError(error, set);
    }
  }
}
