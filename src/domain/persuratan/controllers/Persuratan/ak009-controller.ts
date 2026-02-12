import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";
import { ERole } from "../../../../utils/enumRole";


export class Ak009Controller implements GenericSurat {
    key = "ak9";
    
    public async handleCreate(
        uuid: string, 
        options: { 
            tipe_suratId?: string; 
            information?: string; 
            listLampiran?: string; 
        }, 
        set: any, 
        pengajuanController: PengajuanController
    ): Promise<any> {
        let pegawaiTujuan: any[] = [];
        pegawaiTujuan = await pengajuanController.petugasService.getPegawaiTujuanByRoleTujuan(9);
        
        const mahasiswa = await pengajuanController.mahasiswaService.getByuuid(uuid);

        if (!mahasiswa) {
            return createResponse(404, "Mahasiswa tidak ada");
        }
        
        const data = {
            ...options,
            uuid_mahasiswa: mahasiswa.uuid,
            nim_mahasiswa: mahasiswa.nim || undefined,
            status: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
        };

        const result = await pengajuanController.pengajuanService.create(data);
        
        if (result) {
            // Menandai langkah mahasiswa sebagai selesai
            await pengajuanController.progressService.create({
                idPengajuan: parseInt(result.id),
                role: ERole.PEMOHON,
                status: Status.DISETUJUI_PEMOHON
            });

            // Membuat langkah petugas akademik sebagai menunggu
            for (const pegawai of pegawaiTujuan) {
                await pengajuanController.progressService.create({
                    idPengajuan: parseInt(result.id),
                    role: ERole.PETUGAS_AKADEMIK,
                    status: Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
                    // status: Status.PENGAJUAN_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
                    uuidTujuan: pegawai.uuid // Sekarang ini akan menjadi UUID tunggal
                });
            }

            // create lampiran
            if (options.listLampiran) {
                const urlArray: string[] = options.listLampiran.split(',');
                urlArray.forEach(async (url) => {
                    await pengajuanController.lampiranService.createLampiranSuratMasuk(result.id, url)
                });
            }
            set.status = 201;
            return createResponse(set.status, "Pengajuan Surat created successfully", result);
        }
    }

    public async handleUpdate(uuid: string, idPengajuan: number, options: { tipe_suratId?: string; information?: string; listLampiran?: string; }, set: any, pengajuanController: PengajuanController): Promise<any> {
        throw new Error("Method not implemented.");
    }
}