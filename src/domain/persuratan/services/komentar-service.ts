import db from "../../../infrastructure/database/db";
import { Komentar, PrismaClient } from "@prisma/client";

export class KomentarService {
    constructor(private readonly db: PrismaClient) {}

    public async create(options: { idPengajuan?: number, id_surat_keluar?: number, komentator: string, komentar: string }) {
        const data = {
            id_surat: options.idPengajuan,
            id_surat_keluar: options.id_surat_keluar,
            komentar: options.komentar,
            komentator: options.komentator,
            tanggal: new Date(),
            createdAt: new Date(),
            updatedAt: new Date()
        } as Komentar;
        return await this.db.komentar.create({ data: data });
    }

    public async getAll(idPengajuan: number) {
        return await this.db.komentar.findMany({
            where: {
                id_surat: idPengajuan
            }
        });
    }
}