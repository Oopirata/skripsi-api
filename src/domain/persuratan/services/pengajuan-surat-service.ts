import { SuratMahasiswa, PrismaClient, Status } from "@prisma/client";
import { ConfigurationServicePlaceholders } from "aws-sdk/lib/config_service_placeholders";

export class PengajuanService {
  constructor(private readonly db: PrismaClient) {}

  public async create(options: {
    uuid_mahasiswa?: string;
    nim_mahasiswa?: string;
    tipe_suratId?: string;
    information?: string;
    status: Status;
  }): Promise<any> {
    try {
      const data = {
        uuid_mahasiswa: options.uuid_mahasiswa,
        nim_mahasiswa: options.nim_mahasiswa,
        tipe_suratId: options.tipe_suratId,
        information: options.information,
        status: options.status,
        keterangan_surat: "",
        tanggal_pengajuan: new Date(),
      } as SuratMahasiswa;

      // Lakukan operasi create
      return await this.db.suratMahasiswa.create({ data });
    } catch (error) {
      // Tangani error (misal logging)
      console.log("Terjadi kesalahan saat create suratMahasiswa:", error);

      // Rethrow atau kembalikan error
      throw new Error("Gagal membuat suratMahasiswa");
    }
  }

  public async update(
    id: number,
    options: {
      tipe_suratId?: string;
      information?: string;
      status?: Status;
      keterangan_surat?: string;
    }
  ): Promise<any> {
    console.log("APA STATUSNYA ? ", options.status)
    // Prepare update data
    const updateData = {} as Partial<SuratMahasiswa>;

    // Only include fields that are provided in options
    if (options.information !== undefined)
      updateData.information = options.information;
    if (options.status !== undefined) updateData.status = options.status;
    if (options.keterangan_surat !== undefined)
      updateData.keterangan_surat = options.keterangan_surat;

    // Add last update timestamp
    updateData.updatedAt = new Date();

    console.log("APA UPDATE STATUSNYA ? ", updateData.status)
    // Update the record in database
    return this.db.suratMahasiswa.update({
      where: { id: id },
      data: updateData,
    });
  }

  public async getByIdPengajuan(idSurat: number) {
    return this.db.suratMahasiswa.findUnique({
      where: {
        id: idSurat,
      },
      include: {
        mahasiswa: {
          include: {
            user: {
              select: {
                name: true
              },
            },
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
              include: {
                role: true,
              },
              where: { deletedAt: null },
              orderBy: { createdAt: "desc" },
            },
            Lampiran: {
              where: { deletedAt: null },
            },
            pemberi_ttd: true,
            surat_masuk: true,
          },
        },
        lampirans: true,
        progresses: {
          include: {
            role: {},
          },
          orderBy: {
            createdAt: "desc",
          },
        },
        komentars: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });
  }

  public async getByNIMPemohon(nim: string, limit: number, offset: number) {
    const where: any = {
      nim_mahasiswa: nim,
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: {
          tipe_surat: true,
          mahasiswa: true,
        },
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getByStatusdanUUID(
    status: Status[] = ["DISETUJUI"],
    uuid: string,
    limit: number,
    offset: number,
    role?: number
  ) {
    // Hanya tampilkan surat yang:
    // - status surat sesuai (menunggu/perlu revisi untuk role terkait)
    // - MEMILIKI progress yang ditujukan ke uuid tersebut DAN (opsional) sesuai role
    const where: any = {
      status: {
        in: status,
      },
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
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          progresses: {
            where: {
              status: {
                in: status,
              },
              uuidTujuan: uuid,
            },
          },
          mahasiswa: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getByStatus(
    status: Status[] = ["DISETUJUI"],
    limit: number,
    offset: number
  ) {
    const where: any = {
      status: {
        in: status,
      },
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          mahasiswa: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  // Admin Departemen special: include items assigned to Admin Dep AND override candidates (Dospem/Kaprodi) within same departemen
  public async getByStatusdanUUIDOrOverrideAdmin(
    uuid: string,
    departemenId: number,
    limit: number,
    offset: number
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
        orderBy: { createdAt: "desc" },
        include: {
          mahasiswa: {
            include: {
              user: { select: { name: true } },
            },
          },
          tipe_surat: true,
          progresses: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);

    return { pengajuan, total };
  }

  public async getByExcludedStatus(
    uuid: string,
    status: Status[] = ["DISETUJUI"],
    role: number,
    limit: number,
    offset: number
  ) {
    const where: any = {
      status: {
        notIn: status,
      },
      progresses: {
        some: {
          role: {
            id: role,
          },
          uuidTujuan: uuid,
        },
      },
    };
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          mahasiswa: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
          progresses: {
            where: {
              role: {
                id: role,
              },
            },
            orderBy: {
              createdAt: "desc",
            },
          },
          tipe_surat: true,
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getByRole(role: number, limit: number, offset: number) {
    const where: any = {
      progresses: {
        some: {
          role: {
            id: role,
          },
        },
      },
    };

    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: {
          progresses: {
            where: {
              role: {
                id: role,
              },
            },
            orderBy: {
              createdAt: "desc",
            },
          },
          mahasiswa: {},
          tipe_surat: {},
        },
        where: where,
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where: where }),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getAll(limit: number, offset: number) {
    const [pengajuan, total] = await this.db.$transaction([
      this.db.suratMahasiswa.findMany({
        include: {
          mahasiswa: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
              prodi: {
                select: {
                  nama_prodi: true,
                },
              },
              departemen: {
                select: {
                  nama_departemen: true,
                },
              },
            },
          },
          tipe_surat: {
            select: {
              nama_surat: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({}),
    ]);

    return {
      pengajuan,
      total,
    };
  }

  public async getAntrianTiapSurat(
    uuid: string,
    status: Status[] = ["DISETUJUI"]
  ) {

    console.log("status =>", status);
    console.log("uuid =>", uuid);
    
    // Ambil semua surat mahasiswa yang memiliki status tertentu
    // dan memiliki progress yang DITUJUKAN ke uuid tersebut DENGAN status yang sesuai.
    const groupByLetter = await this.db.suratMahasiswa.findMany({
      where: {
        status: {
          in: status,
        },
        progresses: {
          some: {
            uuidTujuan: uuid,
            status: { in: status },
          },
        },
      },
      include: {
        progresses: {
          where: {
            status: {
              in: status,
            },
            uuidTujuan: uuid,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
        tipe_surat: true, // Menyertakan referensi nama surat
      },
    });

    console.log("groupByLetter =>", groupByLetter);

    // Lakukan pengelompokan berdasarkan tipe_surat
    const groupedData = groupByLetter.reduce((acc: Record<string, { tipe_surat: string; nama_surat: string; jumlah: number }>, item) => {
      const key = item.tipe_surat.id;
      if (!acc[key]) {
        acc[key] = {
          tipe_surat: key,
          nama_surat: item.tipe_surat.nama_surat || "Unknown", // Gunakan nama dari tipe_surat
          jumlah: 0,
        };
      }
      acc[key].jumlah += 1;
      return acc;
    }, {} as Record<string, { tipe_surat: string; nama_surat: string; jumlah: number }>);

    console.log("groupedData =>", groupedData);

    return Object.values(groupedData);
  }

  // Admin Departemen dashboard variant: include override candidates within same departemen
  public async getAntrianTiapSuratWithOverride(
    uuid: string,
    departemenId: number,
    assignedStatuses: Status[],
    overrideStatuses: Status[]
  ) {
    // Ambil assigned (benar-benar ditujukan ke admin) & overrideCandidates (role lain di departemen yang bisa di-override)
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
          progresses: { include: { role: true }, orderBy: { createdAt: 'desc' } },
        },
        orderBy: { createdAt: 'desc' }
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
          progresses: { include: { role: true }, orderBy: { createdAt: 'desc' } },
        },
        orderBy: { createdAt: 'desc' }
      })
    ]);

    // Helper untuk agregasi jumlah per tipe_surat (jika FE masih butuh ringkasan)
    const aggregate = (rows: any[]) => Object.values(rows.reduce((acc: Record<string, { tipe_surat: string; nama_surat: string; jumlah: number }>, r: any) => {
      const key = r.tipe_surat.id;
      if (!acc[key]) {
        acc[key] = { tipe_surat: key, nama_surat: r.tipe_surat.nama_surat || 'Unknown', jumlah: 0 };
      }
      acc[key].jumlah += 1;
      return acc;
    }, {}));

    return {
      assigned,
      override: overrideCandidates,
      summary: {
        assigned: aggregate(assigned),
        override: aggregate(overrideCandidates)
      }
    };
  }

  public async changeInformationById(idPengajuan: number, information: string) {
    return this.db.suratMahasiswa.update({
      where: {
        id: idPengajuan,
      },
      data: {
        information: information,
      },
    });
  }

  public async changeStatusById(
    idSurat: number,
    status: Status,
    keterangan?: string
  ) {
    return this.db.suratMahasiswa.update({
      where: {
        id: idSurat,
      },
      data: {
        status: status,
        ...(keterangan ? { keterangan_surat: keterangan } : {}),
      },
    });
  }

  public async changeNomorSurat(idSurat: number, nomorSurat: string) {
    return this.db.suratMahasiswa.update({
      where: {
        id: idSurat,
      },
      data: {
        keterangan_surat: nomorSurat,
      },
    });
  }

  //add service from teja, untuk mengubah status surat mahasiswa
  public async changeStateSuratById(idPengajuan: number, state_surat: string) {
    return this.db.suratMahasiswa.update({
      where: {
        id: idPengajuan,
      },
      data: {
        state_surat: state_surat,
      },
    });
  }

  // Read-only filtered list for monitoring role (pegawai ukt)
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
    offset: number
  ) {
    const where: any = { };

    if (filters.q && filters.q.trim()) {
      const q = filters.q.trim();
      where.OR = [
        { nim_mahasiswa: { contains: q, mode: 'insensitive' } },
        { mahasiswa: { user: { name: { contains: q, mode: 'insensitive' } } } },
      ];
    }

    if (filters.status) {
      const statuses = Array.isArray(filters.status)
        ? filters.status
        : String(filters.status)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
      if (statuses.length) {
        where.status = { in: statuses as Status[] };
      }
    }

    if (filters.tipe) {
      where.tipe_suratId = { equals: filters.tipe };
    }

    if (filters.departemen) {
      where.mahasiswa = {
        ...(where.mahasiswa || {}),
        departemen: { equals: filters.departemen, mode: 'insensitive' as any },
      };
    }

    if (filters.prodi) {
      where.mahasiswa = {
        ...(where.mahasiswa || {}),
        prodi: { equals: filters.prodi, mode: 'insensitive' as any },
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
            include: {
              user: { select: { name: true } },
            },
          },
          tipe_surat: true,
          lampirans: true,
          progresses: {
            include: { role: true },
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.db.suratMahasiswa.count({ where }),
    ]);

    return { pengajuan, total };
  }
}
