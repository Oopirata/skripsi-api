import { PrismaClient } from "@prisma/client";
import db from "../../../infrastructure/database/db";

export interface PembimbingMappingUpsert {
  uuid_mahasiswa: string;
  pembimbing1_uuid: string;
  pembimbing2_uuid?: string | null;
}

export class PembimbingMappingService {
  constructor(private readonly prisma: PrismaClient) {
    this.prisma = db;
  }

  async getByMahasiswaUuid(uuid_mahasiswa: string) {
    return this.prisma.pembimbingMapping.findUnique({
      where: { uuid_mahasiswa },
    });
  }

  async upsertMapping(data: PembimbingMappingUpsert) {
    const { uuid_mahasiswa, pembimbing1_uuid, pembimbing2_uuid } = data;
    return this.prisma.pembimbingMapping.upsert({
      where: { uuid_mahasiswa },
      create: { uuid_mahasiswa, pembimbing1_uuid, pembimbing2_uuid: pembimbing2_uuid ?? null },
      update: { pembimbing1_uuid, pembimbing2_uuid: pembimbing2_uuid ?? null },
    });
  }

  async updateMapping(uuid_mahasiswa: string, data: Omit<PembimbingMappingUpsert, "uuid_mahasiswa">) {
    return this.prisma.pembimbingMapping.update({
      where: { uuid_mahasiswa },
      data: {
        pembimbing1_uuid: data.pembimbing1_uuid,
        pembimbing2_uuid: data.pembimbing2_uuid ?? null,
        updatedAt: new Date(),
      },
    });
  }

  async deleteMapping(uuid_mahasiswa: string) {
    return this.prisma.pembimbingMapping.update({
      where: { uuid_mahasiswa },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  async hardDeleteMapping(uuid_mahasiswa: string) {
    return this.prisma.pembimbingMapping.delete({
      where: { uuid_mahasiswa },
    });
  }
}
