import { Jenjang } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { ProgramStudiService } from "../services/program-studi-service";

export class ProgramStudiController {
  constructor(private readonly programStudiService: ProgramStudiService) {}

  public async createProgramStudi(body: any, set: any) {
    try {
      const { nama_prodi, kode_prodi, jenjang, id_departemen } = body;
      if (!nama_prodi || !kode_prodi || !jenjang || !id_departemen) {
        return createResponse(400, "nama_prodi, kode_prodi, jenjang, dan id_departemen wajib diisi", null, set);
      }

      const result = await this.programStudiService.createProgramStudi({
        nama_prodi,
        kode_prodi,
        jenjang: jenjang as Jenjang,
        id_departemen: Number(id_departemen),
      });

      return createResponse(201, "Program studi berhasil dibuat", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async getAllProgramStudi(set: any) {
    try {
      const result = await this.programStudiService.getAllProgramStudi();
      return createResponse(200, "Daftar program studi berhasil diambil", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async getProgramStudiById(id_prodi: number, set: any) {
    try {
      const result = await this.programStudiService.getProgramStudiById(id_prodi);
      if (!result) {
        return createResponse(404, "Program studi tidak ditemukan", null, set);
      }

      return createResponse(200, "Program studi berhasil diambil", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async updateProgramStudi(id_prodi: number, body: any, set: any) {
    try {
      const { nama_prodi, kode_prodi, jenjang, id_departemen } = body;
      const result = await this.programStudiService.updateProgramStudi(id_prodi, {
        nama_prodi,
        kode_prodi,
        jenjang,
        id_departemen,
      });

      return createResponse(200, "Program studi berhasil diperbarui", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async deleteProgramStudi(id_prodi: number, set: any) {
    try {
      const result = await this.programStudiService.deleteProgramStudi(id_prodi);
      return createResponse(200, "Program studi berhasil dihapus", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }
}

