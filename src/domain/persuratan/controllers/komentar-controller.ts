import { createResponse, handleError } from "../../../utils/responseHelper";
import { KomentarService } from "../services/komentar-service";

export class KomentarController {
    private komentarService: KomentarService;

    constructor(komentarService: KomentarService) {
        this.komentarService = komentarService;
    }

    public async getAllCommentByPengajuanId(pengajuanId: number, set: any) {
        try {
            const result = await this.komentarService.getAll(pengajuanId);
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async createComment(pengajuanId: number, options: { komentator: string, komentar: string, type: string }, set: any) {
        try {
            let result = undefined;
            if(options.type === "surat-masuk"){
                result = await this.komentarService.create({ idPengajuan: pengajuanId, komentator: options.komentator, komentar: options.komentar });
            }else{
                result = await this.komentarService.create({ id_surat_keluar: pengajuanId, komentator: options.komentator, komentar: options.komentar });
            }
            set.status = 201;
            return createResponse(201, "Comment created successfully", result);
        } catch (err: any) {
            console.log(err);
            return handleError(err, set);
        }
    }
}