import db from "../../../infrastructure/database/db";
import { HakAkses, PrismaClient } from "@prisma/client";
import { UserService } from "./user-service";
import { randomUUIDv7 } from "bun";

export class PetugasService {
  constructor(private readonly db: PrismaClient) { }

  public async getPetugasByNIP(nip: string) {
    return await this.db.pegawai.findFirst({
      where: {
        nip: nip,
      },
      include: {
        user: {
          select: {
            uuid: true,
          },
        },
      },
    });
  }

  public async getPetugasByRole(role: number) {
    return await this.db.user.findMany({
      select: {
        uuid: true,
        name: true,
        email: true,
        Pegawai: true,
        HakAkses: {
          select: {
            role: true,
            roleRef: {
              select: {
                nama: true,
              },
            },
          },
        },
      },
      where: {
        HakAkses: {
          some: {
            role: role,
          },
        },
      },
    });
  }

  public async getPetugasByRoles(roles: number[]) {
    return await this.db.user.findMany({
      select: {
        uuid: true,
        name: true,
        email: true,
        Pegawai: true,
        HakAkses: {
          select: {
            role: true,
            roleRef: {
              select: {
                nama: true,
              },
            },
          },
        },
      },
      where: {
        HakAkses: {
          some: {
            role: {
              in: roles,
            },
          },
        },
      },
    });
  }

  public async getPetugasByuuid(uuid: string) {
    return await this.db.pegawai.findFirst({
      where: {
        uuid: uuid,
      },
      include: {
        user: {
          include: {
            HakAkses: {
              include: {
                roleRef: true,
              },
            },
            TandaTangan: true,
          },
        },
      },
    });
  }

  public async getPetugasByProdiAndRole(prodi_input: number, role: number) {
    let id_prodiNormalized: number;

    if (prodi_input >= 100000) {
      const mapping: Record<number, number> = {
        240101: 6,
        240102: 7,
        240201: 9,
        240202: 10,
        240203: 11,
        240301: 3,
        240401: 4,
        240402: 5,
        240501: 8,
        240601: 1,
        240111: 14,
      };
      id_prodiNormalized = mapping[prodi_input] || 0;
    } else {
      id_prodiNormalized = prodi_input;
    }

    if (id_prodiNormalized === 0) {
      return [];
    }

    const dataDosen = await this.db.user.findMany({
      select: {
        uuid: true,
        name: true,
        email: true,
        Pegawai: true,
        TandaTangan: true,
      },
      where: {
        Pegawai: {
          id_prodi: id_prodiNormalized,
          deletedAt: null,
        },
        HakAkses: {
          some: {
            role: role,
            deletedAt: null,
          },
        },
        deletedAt: null,
      },
    });

    return dataDosen;
  }

  private mapProdiCode(idProdi: number): number {
    const prodiMapping: Record<number, number> = {
      240101: 6,
      240102: 7,
      240201: 9,
      240202: 10,
      240203: 11,
      240301: 3,
      240401: 4,
      240402: 5,
      240501: 8,
      240601: 1,
    };
    return prodiMapping[idProdi] || idProdi || 14;
  }

  public async createPetugas(
    nama: string,
    email: string,
    jabatan: string,
    no_hp: string,
    nip: string,
    idDepartemen: number,
    idProdi: number,
    roles: number[]
  ) {
    const userService = new UserService(this.db);
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
      throw new Error(`Email ${email} sudah digunakan oleh pengguna lain. Silakan gunakan email yang berbeda.`);
    }

    const existingPegawai = await this.db.pegawai.findUnique({
      where: { nip: nip }
    });
    if (existingPegawai) {
      throw new Error(`NIP ${nip} sudah terdaftar dalam sistem. Silakan periksa kembali NIP yang diinput.`);
    }

    const bcryptHash = await Bun.password.hash(
      process.env.DEFAULT_PASSWORD || "rumitpassword123"
    );

    const mappedProdi = this.mapProdiCode(idProdi);
    try {
      const result = await this.db.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            uuid: randomUUIDv7(),
            name: nama,
            email: email,
            password: bcryptHash,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        });

        await tx.pegawai.create({
          data: {
            uuid: newUser.uuid,
            nip: nip,
            jabatan: jabatan,
            id_departemen: idDepartemen,
            id_prodi: mappedProdi,
            no_hp: no_hp,
            createdAt: new Date(),
          },
        });

        if (roles && roles.length > 0) {
          await tx.hakAkses.createMany({
            data: roles.map((role) => ({
              uuid: newUser.uuid,
              role: role,
              createdAt: new Date(),
            })),
          });
        }

        return newUser;
      });

      return result;
    } catch (error) {
      throw error;
    }
  }

  public async getPetugasByDepartemenAndRole(
    id_departemen: string,
    role: number
  ) {
    const dataDosen = await this.db.user.findFirst({
      select: {
        uuid: true,
        name: true,
        email: true,
        Pegawai: true,
        TandaTangan: true,
      },
      where: {
        Pegawai: {
          id_departemen: parseInt(id_departemen),
        },
        HakAkses: {
          some: {
            role: role,
          },
        },
      },
    });
    return dataDosen;
  }

  public async getAllDataPetugasByuuid(uuid: string) {
    return await this.db.pegawai.findFirst({
      where: {
        uuid: uuid,
      },
      include: {
        user: {
          include: {
            HakAkses: {
              include: {
                roleRef: true,
              },
            },
            TandaTangan: true,
          },
        },
        departemen: true,
        prodi: true,
      },
    });
  }

  public async getAllPetugasByEmail(email: string) {
    return await this.db.user.findFirst({
      where: {
        email: email,
      },
      include: {
        Pegawai: {
          include: {
            departemen: true,
            prodi: true,
          },
        },
      },
    });
  }

  public async getPegawaiTujuanByRoleTujuan(role: number) {
    return await this.db.pegawai.findMany({
      where: {
        user: {
          HakAkses: {
            some: {
              role: role
            }
          }
        }
      }, select: { // Tambahkan properti select ini
        uuid: true
        // Jika Anda juga membutuhkan properti lain seperti nama, Anda bisa menambahkannya di sini:
        // nama: true
      }
    })
  }

  public async updatePetugas(
    uuid: string,
    nama: string,
    email: string,
    jabatan: string,
    no_hp: string,
    nip: string,
    idDepartemen: string,
    idProdi: string
  ) {
    const userService = new UserService(this.db);
    const user = await userService.getUserByUUID(uuid);
    if (!user) {
      throw new Error("Data pegawai tidak ditemukan");
    }

    const existingUserByEmail = await userService.getUserByEmail(email);
    if (existingUserByEmail && existingUserByEmail.uuid !== uuid) {
      throw new Error(`Email ${email} sudah digunakan oleh pengguna lain. Silakan gunakan email yang berbeda.`);
    }

    const existingPegawai = await this.db.pegawai.findUnique({
      where: { nip: nip }
    });
    if (existingPegawai && existingPegawai.uuid !== uuid) {
      throw new Error(`NIP ${nip} sudah digunakan oleh pegawai lain. Silakan gunakan NIP yang berbeda.`);
    }
    try {
      const result = await this.db.$transaction(async (tx) => {
        const updatedUser = await tx.user.update({
          where: { uuid: uuid },
          data: {
            name: nama,
            email: email,
            updatedAt: new Date(),
          },
        });

        await tx.pegawai.update({
          where: { uuid: uuid },
          data: {
            nip: nip,
            jabatan: jabatan,
            id_departemen: parseInt(idDepartemen),
            id_prodi: parseInt(idProdi),
            no_hp: no_hp,
            updatedAt: new Date(),
          },
        });

        return updatedUser;
      });

      return result;
    } catch (error) {
      throw error;
    }
  }

  public async getAllPetugas() {
    return await this.db.pegawai.findMany({
      include: {
        user: {
          include: {
            HakAkses: {
              include: {
                roleRef: true,
              },
            },
            TandaTangan: true,
          },
        },
        departemen: true,
        prodi: true,
      },
    });
  }

  public async deletePetugas(uuid: string) {
    const pegawai = await this.db.pegawai.findUnique({
      where: { uuid: uuid },
      include: {
        user: {
          include: {
            HakAkses: true,
            TandaTangan: true
          }
        },
        SuratKeluar: true
      }
    });

    if (!pegawai) {
      throw new Error("Pegawai tidak ditemukan");
    }

    if (pegawai.SuratKeluar && pegawai.SuratKeluar.length > 0) {
      throw new Error(
        `Tidak dapat menghapus pegawai. Ada ${pegawai.SuratKeluar.length} Surat Keluar yang menggunakan tanda tangan pegawai ini. Hapus atau ubah Surat Keluar terlebih dahulu.`
      );
    }

    try {
      await this.db.$transaction(async (tx) => {
        await tx.hakAkses.deleteMany({
          where: { uuid: uuid }
        });

        await tx.tandaTangan.deleteMany({
          where: { uuid_user: uuid }
        });

        await tx.pegawai.delete({
          where: { uuid: uuid }
        });

        await tx.user.delete({
          where: { uuid: uuid }
        });
      });

      return { message: "Pegawai successfully deleted" };
    } catch (error) {
      throw error;
    }
  }
}
