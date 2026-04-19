import { SuratMahasiswa, PrismaClient, Status } from "@prisma/client";
import { PengajuanQueryService } from "./pengajuan-query-service";

/**
 * PengajuanService — setelah Extract Class.
 * Write/mutation ditangani langsung di sini.
 * Read/query didelegasikan ke PengajuanQueryService (composition).
 * Semua method read tetap tersedia di sini agar pemanggil existing tidak perlu diubah.
 */
export class PengajuanService {
  private readonly queryService: PengajuanQueryService;

  constructor(private readonly db: PrismaClient) {
    this.queryService = new PengajuanQueryService(db);
  }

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

      return await this.db.suratMahasiswa.create({ data });
    } catch (error) {
      console.log("Terjadi kesalahan saat create suratMahasiswa:", error);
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
    },
  ): Promise<any> {
    const updateData = {} as Partial<SuratMahasiswa>;

    if (options.information !== undefined)
      updateData.information = options.information;
    if (options.status !== undefined) updateData.status = options.status;
    if (options.keterangan_surat !== undefined)
      updateData.keterangan_surat = options.keterangan_surat;

    updateData.updatedAt = new Date();

    return this.db.suratMahasiswa.update({
      where: { id },
      data: updateData,
    });
  }

  public async changeStatusById(
    idSurat: number,
    status: Status,
    keterangan?: string,
  ) {
    return this.db.suratMahasiswa.update({
      where: { id: idSurat },
      data: {
        status,
        ...(keterangan ? { keterangan_surat: keterangan } : {}),
      },
    });
  }

  public async changeNomorSurat(idSurat: number, nomorSurat: string) {
    return this.db.suratMahasiswa.update({
      where: { id: idSurat },
      data: { keterangan_surat: nomorSurat },
    });
  }

  public async changeStateSuratById(idPengajuan: number, state_surat: string) {
    return this.db.suratMahasiswa.update({
      where: { id: idPengajuan },
      data: { state_surat },
    });
  }

  public async changeInformationById(idPengajuan: number, information: string) {
    return this.db.suratMahasiswa.update({
      where: { id: idPengajuan },
      data: { information },
    });
  }

  // ─── Delegate READ ke PengajuanQueryService ───────────────────────────────
  // Method-method di bawah ini tetap tersedia agar semua pemanggil existing
  // tidak perlu diubah, tapi logikanya sudah dipindah ke PengajuanQueryService.

  public async getByIdPengajuan(idSurat: number) {
    return this.queryService.getByIdPengajuan(idSurat);
  }

  public async getByNIMPemohon(nim: string, limit: number, offset: number) {
    return this.queryService.getByNIMPemohon(nim, limit, offset);
  }

  public async getByStatusdanUUID(
    status: Status[] = ["DISETUJUI"],
    uuid: string,
    limit: number,
    offset: number,
    role?: number,
  ) {
    return this.queryService.getByStatusdanUUID(
      status,
      uuid,
      limit,
      offset,
      role,
    );
  }

  public async getByStatus(
    status: Status[] = ["DISETUJUI"],
    limit: number,
    offset: number,
  ) {
    return this.queryService.getByStatus(status, limit, offset);
  }

  public async getByStatusdanUUIDOrOverrideAdmin(
    uuid: string,
    departemenId: number,
    limit: number,
    offset: number,
  ) {
    return this.queryService.getByStatusdanUUIDOrOverrideAdmin(
      uuid,
      departemenId,
      limit,
      offset,
    );
  }

  public async getAntrianTiapSurat(
    uuid: string,
    status: Status[] = ["DISETUJUI"],
  ) {
    return this.queryService.getAntrianTiapSurat(uuid, status);
  }

  public async getAntrianTiapSuratWithOverride(
    uuid: string,
    departemenId: number,
    assignedStatuses: Status[],
    overrideStatuses: Status[],
  ) {
    return this.queryService.getAntrianTiapSuratWithOverride(
      uuid,
      departemenId,
      assignedStatuses,
      overrideStatuses,
    );
  }

  public async getByExcludedStatus(
    uuid: string,
    status: Status[] = ["DISETUJUI"],
    role: number,
    limit: number,
    offset: number,
  ) {
    return this.queryService.getByExcludedStatus(
      uuid,
      status,
      role,
      limit,
      offset,
    );
  }

  public async getByRole(role: number, limit: number, offset: number) {
    return this.queryService.getByRole(role, limit, offset);
  }

  public async getAll(limit: number, offset: number) {
    return this.queryService.getAll(limit, offset);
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
    return this.queryService.getAllForMonitoring(filters, limit, offset);
  }
}
