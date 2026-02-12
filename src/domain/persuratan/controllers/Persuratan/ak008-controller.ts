import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";



export class Ak008Controller implements GenericSurat {
    key = "ak8";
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
            ...options,
            uuid_mahasiswa: mahasiswa.uuid,
            nim_mahasiswa: mahasiswa.nim || undefined,
            status: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
        };
        const result = await pengajuanController.pengajuanService.create(data);

        // get admin by mahasiswa departemen
        const admin = await pengajuanController.petugasService.getPetugasByDepartemenAndRole(
            mahasiswa.id_prodi !== null ? mahasiswa.id_prodi.toString() : "",
            24
        );
        if (result) {
            await pengajuanController.progressService.create({
                idPengajuan: parseInt(result.id),
                role: 24, // Sekretaris Kadep
                status: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
                uuidTujuan: admin?.uuid,
            });
            // Notifikasi ke Admin Departemen (non-blocking)
            if (admin?.uuid) {
                pengajuanController.notifyApproverByUuid(
                    admin.uuid,
                    {
                        subject: `Ada surat menunggu verifikasi (AK8)`,
                        html: `Dengan hormat, terdapat surat dari ${mahasiswa.user?.name || "Pemohon"
                            }  yang menunggu persetujuan Bapak/Ibu selaku Admin Departemen. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                            }`,
                    },
                    parseInt(result.id)
                ).catch(() => { });
            }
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