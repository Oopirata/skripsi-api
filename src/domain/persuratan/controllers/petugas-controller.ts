import { createResponse, handleError } from "../../../utils/responseHelper";
import { PetugasService } from "../services/petugas-service";
import { HakAksesService } from "../services/hakakses-service";
import db from "../../../infrastructure/database/db";

export class PetugasController {
    private petugasService: PetugasService;
    private HakAses: HakAksesService;

    constructor(petugasService: PetugasService) {
        this.petugasService = petugasService;
        this.HakAses = new HakAksesService(db);
    }

    public async getPetugasByRole(role: number, set: any) {
        try {
            const result = await this.petugasService.getPetugasByRole(role)
            result.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getPegawaiByRoles(body: any, set: any) {
        try {
            const { roles } = body;
            const result = await this.petugasService.getPetugasByRoles(roles)
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    public async getPegawaiByuuid(uuid: string, set: any) {
        try {
            const result = await this.petugasService.getPetugasByuuid(uuid)
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    //add api from teja
    public async getPetugasByProdiAndRole(role: number, id_prodi: number, set: any) {
        try {
            const result = await this.petugasService.getPetugasByProdiAndRole(id_prodi, role);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getPetugasByDepartemenAndRole(role: number, id_departemen: string, set: any) {
        try {
            const result = await this.petugasService.getPetugasByDepartemenAndRole(id_departemen, role);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async createPetugas(body: any, set: any) {
        try {
            const { nama, email, jabatan, no_hp, nip, id_departemen, id_prodi, roles } = body;
            const result = await this.petugasService.createPetugas(nama, email, jabatan, no_hp, nip, id_departemen, id_prodi, roles);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getAllDataPetugasByuuid(uuid: string, set: any) {
        try {
            const result = await this.petugasService.getAllDataPetugasByuuid(uuid)
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    public async getPegawaiByEmail(email: string, set: any) {
        try {
            const result = await this.petugasService.getAllPetugasByEmail(email)
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    public async updatePetugas(uuid: string, body: any, set: any) {
        try {
            const { nama, email, jabatan, no_hp, nip, id_departemen, id_prodi } = body;
            const result = await this.petugasService.updatePetugas(uuid, nama, email, jabatan, no_hp, nip, id_departemen, id_prodi);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getAllDataPetugas(set: any) {
        try {
            const result = await this.petugasService.getAllPetugas()
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    public async getHakAksesByUuid(uuid: string, set: any) {
        try {
            const result = await this.HakAses.getHakAksesByUuid(uuid);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async updateHakAkses(uuid: string, body: any, set: any) {
        try {
            const { roles } = body;
            const result = await this.HakAses.updateHakAkses(uuid, roles);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            console.log(err)
            return handleError(err, set);
        }
    }   

    public async deleteHakAkses(uuid: string, body:any, set: any) {
        try {
            const { role } = body;
            const result = await this.HakAses.deleteHakAkses(uuid,role);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async deletePetugas(uuid: string, set: any) {
        try {
            const result = await this.petugasService.deletePetugas(uuid);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

}