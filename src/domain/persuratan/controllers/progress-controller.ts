import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/ResponseHelper";
import { ProgressService } from "../services/progress.service";


export class ProgressController {
    private progressService: ProgressService;

    constructor(progressService: ProgressService) {
        this.progressService = progressService;
    }

    public async getAllProgresstByPengajuanId(pengajuanId: number, set: any) {
        try {
            const result = await this.progressService.getAll(pengajuanId);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async createProgress(pengajuanId: number, options: { role: number, status: Status }, set: any) {
        try {
            const result = await this.progressService.create({ idPengajuan: pengajuanId, role: options.role, status: options.status });
            set.status = 201;
            return createResponse(201, "Progress created successfully", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }
}