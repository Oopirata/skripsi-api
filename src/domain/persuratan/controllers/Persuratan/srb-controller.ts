import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";
import { ERole } from "../../../../utils/enumRole";



export class SRBController implements GenericSurat {
    key = "srb";
    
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
        const mahasiswa = await pengajuanController.mahasiswaService.getByuuid(uuid);

        if (!mahasiswa) {
            return createResponse(404, "Mahasiswa tidak ada");
        }

        const data = {
            uuid_mahasiswa: mahasiswa.uuid,
            nim_mahasiswa: mahasiswa.nim || undefined,
            status: Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            ...options,
        };
        const result = await pengajuanController.pengajuanService.create(data);
        if (result) {
            // Menandai langkah mahasiswa sebagai selesai
            await pengajuanController.progressService.create({
                idPengajuan: parseInt(result.id),
                role: ERole.PEMOHON,
                status: Status.DISETUJUI_PEMOHON,
            });

            // Membuat langkah petugas akademik sebagai menunggu
            await pengajuanController.progressService.create({
                idPengajuan: parseInt(result.id),
                role: ERole.SUPERVISOR_AKADEMIK,
                status: Status.ANTREAN,
            });

            // create lampiran
            if (options.listLampiran) {
                const urlArray: string[] = options.listLampiran.split(",");
                urlArray.forEach(async (url) => {
                    await pengajuanController.lampiranService.createLampiranSuratMasuk(
                        result.id,
                        url
                    );
                });
            }
            set.status = 201;
            return createResponse(
                set.status,
                "Pengajuan Surat created successfully",
                result
            );
        }
    }
    public async handleUpdate(uuid: string, idPengajuan: number, options: { tipe_suratId?: string; information?: string; listLampiran?: string; }, set: any, pengajuanController: PengajuanController): Promise<any> {
        throw new Error("Method not implemented.");
    }
}