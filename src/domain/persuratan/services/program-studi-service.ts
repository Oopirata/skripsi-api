import { Jenjang, PrismaClient, ProgramStudi } from "@prisma/client";

export class ProgramStudiService {
  constructor(private readonly db: PrismaClient) {}

  public async createProgramStudi(data: {
    nama_prodi: string;
    kode_prodi: string;
    jenjang: Jenjang;
    id_departemen: number;
  }): Promise<ProgramStudi> {
    return this.db.programStudi.create({
      data: {
        nama_prodi: data.nama_prodi,
        kode_prodi: data.kode_prodi,
        jenjang: data.jenjang,
        id_departemen: data.id_departemen,
      },
      include: {
        departemen: true,
      },
    });
  }

  public async getAllProgramStudi(): Promise<ProgramStudi[]> {
    return this.db.programStudi.findMany({
      where: {
        deletedAt: null,
        departemen: {
          deletedAt: null,
        },
      },
      include: {
        departemen: true,
      },
      orderBy: {
        nama_prodi: "asc",
      },
    });
  }

  public async getProgramStudiById(id_prodi: number): Promise<ProgramStudi | null> {
    return this.db.programStudi.findFirst({
      where: {
        id_prodi,
        deletedAt: null,
      },
      include: {
        departemen: true,
      },
    });
  }

  public async updateProgramStudi(
    id_prodi: number,
    data: Partial<{
      nama_prodi: string;
      kode_prodi: string;
      jenjang: Jenjang;
      id_departemen: number;
    }>
  ): Promise<ProgramStudi> {
    return this.db.programStudi.update({
      where: { id_prodi },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: {
        departemen: true,
      },
    });
  }

  public async deleteProgramStudi(id_prodi: number): Promise<ProgramStudi> {
    return this.db.programStudi.delete({
      where: { id_prodi },
      include: {
        departemen: true,
      },
    });
  }
}

