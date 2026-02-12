import {
  Status,
  Prisma,
  SuratMahasiswa as PrismaSuratMahasiswa,
  User,
  Mahasiswa,
  MasterSurat,
  SuratKeluar,
  PrismaClient,
} from "@prisma/client";

type ArsipEntry = PrismaSuratMahasiswa & {
  mahasiswa?: {
    nim?: string | null;
    departemen?: string | null;
    user?: {
      name: string;
    } | null;
  } | null;
  tipe_surat?: {
    // Nama relasi dari SuratMahasiswa ke MasterSurat
    nama_surat: string;
  } | null;
  SuratKeluar?: Array<{
    // Nama relasi dari SuratMahasiswa ke SuratKeluar
    nomor_surat?: string | null;
  }>;
};

export interface ArsipFilterParams {
  nama_pemohon?: string;
  nim_pemohon?: string;
  tanggal_mulai?: string;
  tanggal_selesai?: string;
  status?: Status[];
  tipe_suratId?: string;
  departemen?: string;
  page?: number;
  per_page?: number;
}

export class ArsipSuratService {
  private db: PrismaClient;

  constructor(dbInstance: PrismaClient) {
    this.db = dbInstance;
  }

  async getAllArsipSurat(
    filters: ArsipFilterParams
  ): Promise<{ data: any[]; pagination: any }> {
    const {
      nama_pemohon,
      nim_pemohon,
      tanggal_mulai,
      tanggal_selesai,
      status,
      tipe_suratId,
      departemen,
      page = 1,
      per_page = 20,
    } = filters;

    const skip = (page - 1) * per_page;
    const take = per_page;

    const whereConditions: Prisma.SuratMahasiswaWhereInput = {
      deletedAt: null,
      ...(status && status.length > 0 ? { status: { in: status } } : {}),
    };

    const mahasiswaWhere: Prisma.MahasiswaWhereInput = {};
    if (nim_pemohon) {
      mahasiswaWhere.nim = { contains: nim_pemohon, mode: "insensitive" };
    }
    if (departemen) {
      mahasiswaWhere.departemen = { equals: departemen, mode: "insensitive" };
    }
    if (nama_pemohon) {
      mahasiswaWhere.user = {
        name: { contains: nama_pemohon, mode: "insensitive" },
      };
    }
    if (Object.keys(mahasiswaWhere).length > 0) {
      whereConditions.mahasiswa = mahasiswaWhere;
    }

    if (tipe_suratId) {
      whereConditions.tipe_suratId = tipe_suratId;
    }

    const dateFilter: Prisma.DateTimeFilter<"SuratMahasiswa"> = {};
    if (tanggal_mulai) {
      dateFilter.gte = new Date(tanggal_mulai);
    }
    if (tanggal_selesai) {
      dateFilter.lte = new Date(
        new Date(tanggal_selesai).setHours(23, 59, 59, 999)
      );
    }
    if (tanggal_mulai || tanggal_selesai) {
      whereConditions.tanggal_pengajuan = dateFilter;
    }

    const [arsipEntries, totalItems] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where: whereConditions,
        include: {
          mahasiswa: {
            select: {
              nim: true,
              departemen: true,
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
          tipe_surat: {
            select: { nama_surat: true },
          },
          SuratKeluar: {
            select: { nomor_surat: true },
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
        skip: skip,
        take: take,
        orderBy: { tanggal_pengajuan: "desc" },
      }),
      this.db.suratMahasiswa.count({
        where: whereConditions,
      }),
    ]);

    const transformedData = (arsipEntries as ArsipEntry[]).map((item) => ({
      // Casting ke ArsipEntry
      id_pengajuan: item.id,
      nama_pemohon: item.mahasiswa?.user?.name || "N/A",
      nim: item.mahasiswa?.nim || "N/A",
      departemen: item.mahasiswa?.departemen || "N/A",
      jenis_surat: item.tipe_surat?.nama_surat || item.tipe_suratId || "N/A",
      tanggal_pengajuan: item.tanggal_pengajuan,
      status_terakhir: item.status,
      nomor_surat: item.SuratKeluar?.[0]?.nomor_surat || "-",
    }));

    return {
      data: transformedData,
      pagination: {
        currentPage: page,
        itemsPerPage: take,
        totalItems,
        totalPages: Math.ceil(totalItems / take),
      },
    };
  }
}
