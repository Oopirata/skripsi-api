import { Departemen, PrismaClient } from "@prisma/client";

export class DepartemenService {
  constructor(private readonly db: PrismaClient) {}

  public async createDepartemen(data: {
    nama_departemen: string;
    kode_departemen: string;
  }): Promise<Departemen> {
    return this.db.departemen.create({
      data: {
        nama_departemen: data.nama_departemen,
        kode_departemen: data.kode_departemen,
      },
    });
  }

  public async getAllDepartemen(): Promise<Departemen[]> {
    return this.db.departemen.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        nama_departemen: "asc",
      },
    });
  }

  public async getDepartemenById(id_departemen: number): Promise<Departemen | null> {
    return this.db.departemen.findFirst({
      where: {
        id_departemen,
        deletedAt: null,
      },
    });
  }

  public async updateDepartemen(
    id_departemen: number,
    data: {
      nama_departemen?: string;
      kode_departemen?: string;
    }
  ): Promise<Departemen> {
    return this.db.departemen.update({
      where: { id_departemen },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
  }

  public async deleteDepartemen(id_departemen: number): Promise<Departemen> {
    return this.db.departemen.delete({
      where: { id_departemen },
    });
  }
}

