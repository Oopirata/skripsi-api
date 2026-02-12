import { MasterSurat, PrismaClient } from "@prisma/client";

export class MasterSuratService {
    constructor(private readonly db: PrismaClient) { }

    public async create(options: { idSurat: string, namaSurat: string, template: string, icon: string, description: string }): Promise<MasterSurat> {
        const data: MasterSurat = {
            id: options.idSurat,
            nama_surat: options.namaSurat,
            schema: "{}",
            createdAt: new Date(),
            updatedAt: new Date(),
            deletedAt: null,
        };
        return this.db.masterSurat.create({ data });
    }

    public async getMasterSuratById(idSurat: string): Promise<MasterSurat | null> {
        return this.db.masterSurat.findUnique({
            where: {
                id: idSurat,
                deletedAt: null,
            },
        });
    }

    public async getAll(): Promise<MasterSurat[]> {
        return this.db.masterSurat.findMany({
            where: {
                deletedAt: null,
            },
        });
    }

    public async updateSuratById(options: { idSurat: string, namaSurat: string }): Promise<MasterSurat> {
        const data: Partial<MasterSurat> = {
            nama_surat: options.namaSurat,
            updatedAt: new Date(),
        };
        return this.db.masterSurat.update({
            where: { id: options.idSurat, deletedAt: null },
            data,
        });
    }

    public async deleteMasterSuratById(idSurat: string): Promise<MasterSurat> {
        return this.db.masterSurat.update({
            where: { id: idSurat, deletedAt: null },
            data: {
                deletedAt: new Date(),
            },
        });
    }
}