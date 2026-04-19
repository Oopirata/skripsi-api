import db from "../../../infrastructure/database/db";
import { PrismaClient, Status } from "@prisma/client";

type OverrideOptions = {
  is_override?: boolean;
  override_reason?: string;
  original_role?: number;
  override_by_uuid?: string;
  override_at?: Date;
};

type CreateProgressOptions = {
  idPengajuan: number;
  role: number;
  status: Status;
  keterangan?: string;
  uuidTujuan?: string;
} & OverrideOptions;

export class ProgressService {
  constructor(private readonly db: PrismaClient) {
    this.db = db;
  }

  // Extract Method: bangun field override yang sebelumnya duplikat di create() dan createProgresSuratKeluar()
  private buildOverrideFields(options: OverrideOptions): Record<string, any> {
    const fields: Record<string, any> = {};
    if (options.is_override !== undefined)
      fields.is_override = options.is_override;
    if (options.override_reason !== undefined)
      fields.override_reason = options.override_reason;
    if (options.original_role !== undefined)
      fields.original_role = options.original_role;
    if (options.override_by_uuid !== undefined)
      fields.override_by_uuid = options.override_by_uuid;
    if (options.override_at !== undefined)
      fields.override_at = options.override_at;
    return fields;
  }

  public async create(options: CreateProgressOptions) {
    const data: any = {
      id_surat: options.idPengajuan,
      roleId: options.role,
      status: options.status,
      uuidTujuan: options.uuidTujuan,
      keterangan: options.keterangan,
      tanggal: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      // Gunakan Extract Method — sebelumnya 5 baris if-check duplikat di sini
      ...this.buildOverrideFields(options),
    };
    return await this.db.progress.create({ data });
  }

  public async createProgresSuratKeluar(options: CreateProgressOptions) {
    const data: any = {
      id_surat_keluar: options.idPengajuan, // satu-satunya beda dari create()
      roleId: options.role,
      status: options.status,
      keterangan: options.keterangan,
      uuidTujuan: options.uuidTujuan,
      tanggal: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      // Gunakan Extract Method — sebelumnya 5 baris if-check duplikat di sini
      ...this.buildOverrideFields(options),
    };
    return await this.db.progress.create({ data });
  }

  public async closeLatestWaiting(
    options: {
      idPengajuan: number;
      roleId: number;
      uuidTujuan: string;
      waitingStatuses: Status[];
      newStatus: Status;
      keterangan?: string;
    } & OverrideOptions,
  ) {
    const latest = await this.db.progress.findFirst({
      where: {
        id_surat: options.idPengajuan,
        roleId: options.roleId,
        uuidTujuan: options.uuidTujuan,
        status: { in: options.waitingStatuses },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!latest) return null;

    const data: any = {
      status: options.newStatus,
      updatedAt: new Date(),
      ...(options.keterangan ? { keterangan: options.keterangan } : {}),
      // Gunakan Extract Method — sebelumnya if-check duplikat di sini juga
      ...this.buildOverrideFields(options),
    };

    return this.db.progress.update({ where: { id: latest.id }, data });
  }

  public async getAll(idPengajuan: number) {
    return await this.db.progress.findMany({
      include: {
        role: true,
        userRef: {
          select: { uuid: true, name: true, email: true },
        },
      },
      where: { id_surat: idPengajuan },
      orderBy: { createdAt: "asc" },
    });
  }
}
