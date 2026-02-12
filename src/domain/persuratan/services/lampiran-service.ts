import db from "../../../infrastructure/database/db";
import { Lampiran, PrismaClient } from "@prisma/client";

export class LampiranService {
    constructor(private readonly db: PrismaClient) {}

    public async createLampiranSuratMasuk(idPengajuan: number, link_lampiran: string, label: string = '') {
        const data = {
            id_surat: idPengajuan,
            link_lampiran: link_lampiran,
            label: label,
            createdAt: new Date(),
            updatedAt: new Date()
        } as Lampiran;
        return await this.db.lampiran.create({ data: data });
    }

    public async createLampiranSuratKeluar(idPengajuan: number, link_lampiran: string, label: string = '') {
        const data = {
            id_surat_keluar: idPengajuan,
            link_lampiran: link_lampiran,
            label: label,
            createdAt: new Date(),
            updatedAt: new Date()
        } as Lampiran;
        return await this.db.lampiran.create({ data: data });
    }

    public async getLampiranBySuratMasuk(idPengajuan: number) {
        return await this.db.lampiran.findMany({
            where: {
                id_surat: idPengajuan
            }
        });
    }

    public async deleteLampiranBySuratMasuk(idPengajuan: number) {
        return await this.db.lampiran.deleteMany({
            where: {
                id_surat: idPengajuan
            }
        });
    }

    public async getLampiranBySuratKeluar(idPengajuan: number) {
        return await this.db.lampiran.findMany({
            where: {
                id_surat_keluar: idPengajuan
            }
        });
    }

    public async deleteLampiranBySuratKeluar(idPengajuan: number, ekstensiFile?: string) {
        return await this.db.lampiran.deleteMany({
            where: {
                id_surat_keluar: idPengajuan,
                ...(ekstensiFile && { link_lampiran: { endsWith: `.${ekstensiFile}` } })
            }
        });
    }
}