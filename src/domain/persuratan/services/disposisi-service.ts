import db from "../../../infrastructure/database/db";
import { Disposisi, Komentar, PrismaClient } from "@prisma/client";

export class DisposisiService {
    constructor(private readonly db: PrismaClient) {}

    public async create(idPengajuan: number, nip_petugas: string, keterangan?: string) {
        const data = {
            id_surat: idPengajuan,
            nip_petugas: nip_petugas,
            keterangan: keterangan,
            createdAt: new Date(),
            updatedAt: new Date(),
        } as Disposisi;
        return await this.db.disposisi.create({data})
    }

    public async getDisposisi(
        params: { nip?: string; idSurat?: number; idDisposisi?: number }
    ): Promise<any[] | any | null> {
        if (params.nip) {
            return await this.getByPegawaiNIP(params.nip);
        }

        if (params.idSurat) {
            return await this.getBySuratMahasiswa(params.idSurat)
        }

        if (params.idDisposisi) {
            return await this.getByDisposisiId(params.idDisposisi)
        }

        throw new Error("Invalid parameters");
    }

    public async getByPegawaiNIP(nip: string) {
        return await this.db.disposisi.findMany({
            where: {
                nip_petugas: nip
            },
            include:{
                surat: {
                    include: {
                        tipe_surat: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    public async getBySuratMahasiswa(idSurat: number) {
        return await this.db.disposisi.findMany({
            where:{
                id_surat: idSurat
            }
        })
    }

    public async getByDisposisiId(idDisposisi: number) {
        return await this.db.disposisi.findUnique({
            include:{
                surat: true,
                SuratKeluar: true
            },
            where:{
                id: idDisposisi
            },
        })
    }

    public async updateSuratKeluarByIdDisposisi(idDisposisi: number, suratKeluarId: number){
        return await this.db.disposisi.update({
            where: {id: idDisposisi},
            data: {
                suratKeluarId: suratKeluarId
            }
        })
    }
}