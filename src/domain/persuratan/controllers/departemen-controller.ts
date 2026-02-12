import { createResponse, handleError } from "../../../utils/responseHelper";
import { DepartemenService } from "../services/departemen-service";

export class DepartemenController {
  constructor(private readonly departemenService: DepartemenService) {}

  public async createDepartemen(body: any, set: any) {
    try {
      const { nama_departemen, kode_departemen } = body;
      if (!nama_departemen || !kode_departemen) {
        return createResponse(400, "nama_departemen dan kode_departemen wajib diisi", null, set);
      }
      const result = await this.departemenService.createDepartemen({
        nama_departemen,
        kode_departemen,
      });
      return createResponse(201, "Departemen berhasil dibuat", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async getAllDepartemen(set: any) {
    try {
      const result = await this.departemenService.getAllDepartemen();
      return createResponse(200, "Daftar departemen berhasil diambil", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async getDepartemenById(id_departemen: number, set: any) {
    try {
      const result = await this.departemenService.getDepartemenById(id_departemen);
      if (!result) {
        return createResponse(404, "Departemen tidak ditemukan", null, set);
      }
      return createResponse(200, "Departemen berhasil diambil", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async updateDepartemen(id_departemen: number, body: any, set: any) {
    try {
      const { nama_departemen, kode_departemen } = body;
      const result = await this.departemenService.updateDepartemen(id_departemen, {
        nama_departemen,
        kode_departemen,
      });
      return createResponse(200, "Departemen berhasil diperbarui", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }

  public async deleteDepartemen(id_departemen: number, set: any) {
    try {
      const result = await this.departemenService.deleteDepartemen(id_departemen);
      return createResponse(200, "Departemen berhasil dihapus", result, set);
    } catch (error) {
      return handleError(error, set);
    }
  }
}

