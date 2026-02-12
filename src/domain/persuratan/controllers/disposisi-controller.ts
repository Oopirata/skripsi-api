import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { DisposisiService } from "../services/disposisi-service";
import { KomentarService } from "../services/komentar-service";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { PetugasService } from "../services/petugas-service";
import { ProgressService } from "../services/progress.service";
import { ERole } from "../../../utils/enumRole";
import { Logger } from "../../../utils/logger";

export class DisposisiController {
    private disposisiService: DisposisiService;
    private petugasService: PetugasService;
    private suratMasukService: PengajuanService;
    private progressService: ProgressService;

    constructor(disposisiService: DisposisiService, petugasService: PetugasService, suratMasukService: PengajuanService, progressService: ProgressService) {
        this.disposisiService = disposisiService;
        this.petugasService = petugasService;
        this.suratMasukService = suratMasukService;
        this.progressService = progressService;
    }

    public async getDisposisiByPegawaiNIP(uuid: string, set: any) {
        try {
            const pegawai = await this.petugasService.getPetugasByuuid(uuid.toString())
            if (pegawai) {
                const result = await this.disposisiService.getByPegawaiNIP(pegawai.nip)
                return createResponse(200, "Success", result);
            }
            return createResponse(404, "Pegawai tidak ada");
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    public async getDisposisiBySuratMahasiswa(idSurat: number, set: any) {
        try {

            const result = await this.disposisiService.getBySuratMahasiswa(idSurat)
            return createResponse(200, "Success", result);
        } catch (err: any) {
            Logger.Log(err)
            return handleError(err, set);
        }
    }

    public async getDisposisiByIdDisposisi(idDisposisi: number, set: any) {
        try {

            const result = await this.disposisiService.getByDisposisiId(idDisposisi)
            return createResponse(200, "Success", result);
        } catch (err: any) {
            Logger.Log(err)
            return handleError(err, set);
        }
    }

    public async createDisposisi(pengajuanId: number, options: { uuids: string[], keterangan: string }, set: any) {
        try {
            // change status surat
            await this.suratMasukService.changeStatusById(pengajuanId, Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK)
            const suratMasuk = await this.suratMasukService.getByIdPengajuan(pengajuanId)

            if (!suratMasuk) {
                throw new Error("Surat masuk tidak ditemukan.");
            }
            if (suratMasuk.tipe_suratId === "ak15") {
                // ===== ALUR AK15 (Pengantar PKL) =====
                // Progress: Supervisor Akademik menyetujui
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.SUPERVISOR_AKADEMIK,
                  status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
                  keterangan: options.keterangan,
                });
                // Progress: Selanjutnya, progress untuk petugas akademik
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.PETUGAS_AKADEMIK,
                  status: Status.ANTREAN,
                });
                // Buat disposisi ke pegawai berdasarkan uuids yang diterima
                options.uuids.forEach(async (uuid) => {
                  const pegawai = await this.petugasService.getPetugasByuuid(uuid.toString());
                  if (pegawai) {
                    await this.disposisiService.create(pengajuanId, pegawai.nip, options.keterangan);
                  }
                });
            } else if (suratMasuk.tipe_suratId === "ak8") {
                // ===== ALUR AK8 (Surat Keterangan Lulus) =====
                // Progress: Supervisor Akademik menyetujui
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.SUPERVISOR_AKADEMIK,
                  status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
                  keterangan: options.keterangan,
                });
                // Progress: Selanjutnya, progress untuk petugas akademik
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.PETUGAS_AKADEMIK,
                  status: Status.ANTREAN,
                });
                // Buat disposisi ke pegawai sesuai uuids yang diterima
                options.uuids.forEach(async (uuid) => {
                  const pegawai = await this.petugasService.getPetugasByuuid(uuid.toString());
                  if (pegawai) {
                    await this.disposisiService.create(pengajuanId, pegawai.nip, options.keterangan);
                  }
                });
            } else if (suratMasuk.tipe_suratId === "srb") {
                // ===== ALUR SRB (Surat Rekomendasi Beasiswa) =====
                // Progress: Supervisor Akademik menyetujui
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.SUPERVISOR_AKADEMIK,
                  status: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
                  keterangan: options.keterangan,
                });
                // Progress: Selanjutnya, progress untuk petugas akademik
                await this.progressService.create({
                  idPengajuan: pengajuanId,
                  role: ERole.PETUGAS_AKADEMIK,
                  status: Status.ANTREAN,
                });
                // Buat disposisi ke pegawai sesuai uuids yang diterima
                options.uuids.forEach(async (uuid) => {
                  const pegawai = await this.petugasService.getPetugasByuuid(uuid.toString());
                  if (pegawai) {
                    await this.disposisiService.create(pengajuanId, pegawai.nip, options.keterangan);
                  }
                });
            }else {
                // Jika tipe surat tidak sesuai
                throw new Error("Error 404");
            }

            set.status = 201;
            return createResponse(201, "Disposisi created successfully");
        } catch (err: any) {
            Logger.Log(err);
            return handleError(err, set);
        }
    }
}