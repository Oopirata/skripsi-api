import { PrismaClient, Status } from "@prisma/client";

/**
 * Extract Class dari PengajuanService.
 * Menampung semua operasi READ / query ke tabel suratMahasiswa.
 */
export class PengajuanQueryService {
  constructor(private readonly db: PrismaClient) {}

  public async getByIdPengajuan(idSurat: number) {
    return this.db.suratMahasiswa.findUnique({
      where: { id: idSurat },
      include: {
        mahasiswa: {
          include: {
            user: { select: { name: true } },
            prodi: true,
          },
        },
        tipe_surat: {},
        SuratKeluar: {
          include: {
            Komentar: {
              where: { deletedAt: null },
              orderBy: { createdAt: "desc" },
            },
            Progress: {
              include: { role: true },
              where: { deletedAt: null },
              orderBy: { createdAt: "desc" },
            },
            Lampiran: { where: { deletedAt: null } },
            pemberi_ttd: true,
            surat_masuk: true,
          },
        },
        lampirans: true,
        progresses: {
          include: { role: {} },
          orderBy: { createdAt: "desc" },
        },
        komentars: { orderBy: { createdAt: "desc" } },
      },
    });
  }

  public async getByNIMPemohon(nim: string, limit: number, offset: number) {
    const where: any = { nim_mahasiswa: nim };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: { tipe_surat: true, mahasiswa: true },
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);
    return { pengajuan, total };
  }

  public async getByStatusdanUUID(
    status: Status[] = ["DISETUJUI"],
    uuid: string,
    limit: number,
    offset: number,
    role?: number,
  ) {
    const where: any = {
      status: { in: status },
      progresses: {
        some: {
          uuidTujuan: uuid,
          status: { in: status },
          ...(role ? { role: { id: role } } : {}),
        },
      },
    };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: {
          progresses: {
            where: { status: { in: status }, uuidTujuan: uuid },
          },
          mahasiswa: {
            include: { user: { select: { name: true } } },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);
    return { pengajuan, total };
  }

  public async getByStatus(
    status: Status[] = ["DISETUJUI"],
    limit: number,
    offset: number,
  ) {
    const where: any = { status: { in: status } };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: {
          mahasiswa: { include: { user: { select: { name: true } } } },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);
    return { pengajuan, total };
  }

  public async getByStatusdanUUIDOrOverrideAdmin(
    uuid: string,
    departemenId: number,
    limit: number,
    offset: number,
  ) {
    const assignedStatuses: Status[] = [
      "MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN",
      "PERLU_DIREVISI_ADMIN_DEPARTEMEN",
    ] as unknown as Status[];
    const overrideStatuses: Status[] = [
      "MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING",
      "PERLU_DIREVISI_DOSEN_PEMBIMBING",
      "MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR",
      "PERLU_DIREVISI_DOSEN_KOORDINATOR",
      "MENUNGGU_VERIFIKASI_KAPRODI",
      "PERLU_DIREVISI_KAPRODI",
      "MENUNGGU_VERIFIKASI_KADEP",
      "PERLU_DIREVISI_KADEP",
      "MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP",
      "PERLU_DIREVISI_SEKRETARIS_KADEP",
    ] as unknown as Status[];

    const where: any = {
      OR: [
        {
          status: { in: assignedStatuses },
          progresses: {
            some: {
              uuidTujuan: uuid,
              status: { in: assignedStatuses },
              role: { id: 24 },
            },
          },
        },
        {
          status: { in: overrideStatuses },
          mahasiswa: {
            OR: [
              { id_departemen: departemenId },
              { prodi: { id_departemen: departemenId } },
            ],
          },
        },
      ],
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where,
        include: {
          mahasiswa: {
            include: {
              user: { select: { name: true } },
              prodi: { select: { nama_prodi: true } },
              departemen: { select: { nama_departemen: true } },
            },
          },
          tipe_surat: { select: { nama_surat: true } },
        },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({}),
    ]);
    return { pengajuan, total };
  }

  public async getAntrianTiapSurat(uuid: string, status: Status[] = ["DISETUJUI"]) {
    const groupByLetter = await this.db.suratMahasiswa.findMany({
      where: {
        status: { in: status },
        progresses: {
          some: { uuidTujuan: uuid, status: { in: status } },
        },
      },
      include: {
        progresses: {
          where: { status: { in: status }, uuidTujuan: uuid },
          orderBy: { createdAt: "desc" },
        },
        tipe_surat: true,
      },
    });

    const groupedData = groupByLetter.reduce(
      (acc: Record<string, { tipe_surat: string; nama_surat: string; jumlah: number }>, item) => {
        const key = item.tipe_surat.id;
        if (!acc[key]) {
          acc[key] = {
            tipe_surat: key,
            nama_surat: item.tipe_surat.nama_surat || "Unknown",
            jumlah: 0,
          };
        }
        acc[key].jumlah += 1;
        return acc;
      },
      {},
    );
    return Object.values(groupedData);
  }

  public async getAntrianTiapSuratWithOverride(
    uuid: string,
    departemenId: number,
    assignedStatuses: Status[],
    overrideStatuses: Status[],
  ) {
    const [assigned, overrideCandidates] = await Promise.all([
      this.db.suratMahasiswa.findMany({
        where: {
          status: { in: assignedStatuses },
          progresses: {
            some: {
              uuidTujuan: uuid,
              status: { in: assignedStatuses },
              role: { id: 24 },
            },
          },
        },
        include: {
          tipe_surat: true,
          mahasiswa: { include: { user: { select: { name: true } }, prodi: true } },
          progresses: { include: { role: true }, orderBy: { createdAt: "desc" } },
        },
        orderBy: { createdAt: "desc" },
      }),
      this.db.suratMahasiswa.findMany({
        where: {
          status: { in: overrideStatuses },
          mahasiswa: {
            OR: [
              { id_departemen: departemenId },
              { prodi: { id_departemen: departemenId } },
            ],
          },
        },
        include: {
          tipe_surat: true,
          mahasiswa: { include: { user: { select: { name: true } }, prodi: true } },
          progresses: { include: { role: true }, orderBy: { createdAt: "desc" } },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const aggregate = (rows: any[]) =>
      Object.values(
        rows.reduce(
          (acc: Record<string, { tipe_surat: string; nama_surat: string; jumlah: number }>, r: any) => {
            const key = r.tipe_surat.id;
            if (!acc[key]) {
              acc[key] = { tipe_surat: key, nama_surat: r.tipe_surat.nama_surat || "Unknown", jumlah: 0 };
            }
            acc[key].jumlah += 1;
            return acc;
          },
          {},
        ),
      );

    return {
      assigned,
      override: overrideCandidates,
      summary: { assigned: aggregate(assigned), override: aggregate(overrideCandidates) },
    };
  }

  public async getByExcludedStatus(
    uuid: string,
    status: Status[] = ["DISETUJUI"],
    role: number,
    limit: number,
    offset: number,
  ) {
    const where: any = {
      status: { notIn: status },
      progresses: { some: { role: { id: role }, uuidTujuan: uuid } },
    };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: {
          mahasiswa: { include: { user: { select: { name: true } } } },
          progresses: {
            where: { role: { id: role } },
            orderBy: { createdAt: "desc" },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);
    return { pengajuan, total };
  }

  public async getByRole(role: number, limit: number, offset: number) {
    const where: any = { progresses: { some: { role: { id: role } } } };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: {
          progresses: {
            where: { role: { id: role } },
            orderBy: { createdAt: "desc" },
          },
          mahasiswa: {},
          tipe_surat: {},
        },
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);
    return { pengajuan, total };
  }

  public async getAll(limit: number, offset: number) {
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: {
          mahasiswa: {
            include: { user: { select: { name: true } } },
          },
          tipe_surat: true,
        },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({}),
    ]);
    return { pengajuan, total };
  }

  public async getAllForMonitoring(
    filters: {
      q?: string;
      status?: string | string[];
      tipe?: string;
      departemen?: string;
      prodi?: string;
      startDate?: string;
      endDate?: string;
    },
    limit: number,
    offset: number,
  ) {
    const where: any = {};

    if (filters.q && filters.q.trim()) {
      const q = filters.q.trim();
      where.OR = [
        { nim_mahasiswa: { contains: q, mode: "insensitive" } },
        { mahasiswa: { user: { name: { contains: q, mode: "insensitive" } } } },
      ];
    }

    if (filters.status) {
      const statuses = Array.isArray(filters.status)
        ? filters.status
        : String(filters.status).split(",").map((s) => s.trim()).filter(Boolean);
      if (statuses.length) where.status = { in: statuses as Status[] };
    }

    if (filters.tipe) where.tipe_suratId = { equals: filters.tipe };

    if (filters.departemen) {
      where.mahasiswa = {
        ...(where.mahasiswa || {}),
        departemen: { equals: filters.departemen, mode: "insensitive" as any },
      };
    }

    if (filters.prodi) {
      where.mahasiswa = {
        ...(where.mahasiswa || {}),
        prodi: { equals: filters.prodi, mode: "insensitive" as any },
      };
    }

    if (filters.startDate || filters.endDate) {
      const createdAt: any = {};
      if (filters.startDate) createdAt.gte = new Date(filters.startDate);
      if (filters.endDate) createdAt.lte = new Date(filters.endDate);
      where.createdAt = createdAt;
    }

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where,
        include: {
          mahasiswa: {
            include: { user: { select: { name: true } } },
          },
          tipe_surat: true,
          lampirans: true,
          progresses: {
            include: { role: true },
            orderBy: { createdAt: "desc" },
          },
        },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);

    return { pengajuan, total };
  }
}
