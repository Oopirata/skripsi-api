import db from "../../../infrastructure/database/db";
import { PrismaClient, Progress, Status } from "@prisma/client";

export class ProgressService {
    
    constructor(private readonly db: PrismaClient) {
        this.db = db;
    }

    public async create(options: { idPengajuan: number, role: number, status: Status, keterangan?: string, uuidTujuan?: string, is_override?: boolean, override_reason?: string, original_role?: number, override_by_uuid?: string, override_at?: Date }) {
        const data: any = {
            id_surat: options.idPengajuan,
            roleId: options.role,
            status: options.status,
            uuidTujuan: options.uuidTujuan,
            keterangan: options.keterangan,
            tanggal: new Date(),
            createdAt: new Date(),
            updatedAt: new Date()
        };
        if (options.is_override !== undefined) data.is_override = options.is_override;
        if (options.override_reason !== undefined) data.override_reason = options.override_reason;
        if (options.original_role !== undefined) data.original_role = options.original_role;
        if (options.override_by_uuid !== undefined) data.override_by_uuid = options.override_by_uuid;
        if (options.override_at !== undefined) data.override_at = options.override_at;
        return await this.db.progress.create({ data });
    }

    // Close the latest waiting progress for a specific role and uuidTujuan by updating its status
    public async closeLatestWaiting(
        options: {
            idPengajuan: number,
            roleId: number,
            uuidTujuan: string,
            waitingStatuses: Status[],
            newStatus: Status,
            keterangan?: string,
            is_override?: boolean,
            override_reason?: string,
            override_by_uuid?: string,
            override_at?: Date
        }
    ) {
        const latest = await this.db.progress.findFirst({
            where: {
                id_surat: options.idPengajuan,
                roleId: options.roleId,
                uuidTujuan: options.uuidTujuan,
                status: { in: options.waitingStatuses }
            },
            orderBy: { createdAt: 'desc' }
        });

        if (!latest) return null;

        const data: any = {
            status: options.newStatus,
            updatedAt: new Date(),
        };
        if (options.keterangan) data.keterangan = options.keterangan;
        if (options.is_override !== undefined) data.is_override = options.is_override;
        if (options.override_reason !== undefined) data.override_reason = options.override_reason;
        if (options.override_by_uuid !== undefined) data.override_by_uuid = options.override_by_uuid;
        if (options.override_at !== undefined) data.override_at = options.override_at;

        return this.db.progress.update({ where: { id: latest.id }, data });
    }

    public async createProgresSuratKeluar(options: { idPengajuan: number, role: number, status: Status, keterangan?: string, uuidTujuan?: string, is_override?: boolean, override_reason?: string, original_role?: number, override_by_uuid?: string, override_at?: Date }) {
        const data: any = {
            id_surat_keluar: options.idPengajuan,
            roleId: options.role,
            status: options.status,
            keterangan: options.keterangan,
            uuidTujuan: options.uuidTujuan,
            tanggal: new Date(),
            createdAt: new Date(),
            updatedAt: new Date()
        };
        if (options.is_override !== undefined) data.is_override = options.is_override;
        if (options.override_reason !== undefined) data.override_reason = options.override_reason;
        if (options.original_role !== undefined) data.original_role = options.original_role;
        if (options.override_by_uuid !== undefined) data.override_by_uuid = options.override_by_uuid;
        if (options.override_at !== undefined) data.override_at = options.override_at;
        return await this.db.progress.create({ data });
    }

    public async getAll(idPengajuan: number) {
        return await this.db.progress.findMany({
            include: {
                role: true,
                userRef: {
                    select: {
                        uuid: true,
                        name: true,
                        email: true
                    }
                }
            },where: {
                id_surat: idPengajuan
            },
            orderBy: {
                createdAt: 'asc'
            }
        });
    }
}