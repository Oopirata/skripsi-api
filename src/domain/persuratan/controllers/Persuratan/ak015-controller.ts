import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";
import { ERole } from "../../../../utils/enumRole";



export class Ak015Controller implements GenericSurat {
    key = "ak15";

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
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            ...options,
        };

        const result = await pengajuanController.pengajuanService.create(data);

        if (!result) {
            return createResponse(502, "Gagal membuat surat");
        }

        // information
        const information = await JSON.parse(options.information!);

        // cari uuid dospem
        const dospem = await pengajuanController.petugasService.getPetugasByNIP(
            information.nip_dosen_pembimbing
        );

        // role masih hardcoded
        await pengajuanController.progressService.create({
            idPengajuan: parseInt(result.id),
            role: ERole.DOSEN_PEMBIMBING,
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            uuidTujuan: dospem?.uuid,
        });
        // Notifikasi ke Dosen Pembimbing (non-blocking)
        if (dospem?.uuid) {
            pengajuanController.notifyApproverByUuid(
                dospem.uuid,
                {
                    subject: `Dengan hormat, terdapat surat menunggu verifikasi (AK15)`,
                    html: ` dari ${mahasiswa.user?.name || "Pemohon"
                        } yang menunggu persetujuan Bapak/Ibu selaku Dosen Pembimbing. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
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

    public async handleUpdate(uuid: string, idPengajuan: number, options: { tipe_suratId?: string; information?: string; listLampiran?: string; }, set: any, pengajuanController: PengajuanController): Promise<any> {
        const result = await pengajuanController.pengajuanService.update(idPengajuan, options);
        if (!result) {
            return createResponse(404, "Pengajuan Surat not found");
        }

        const mahasiswa = await pengajuanController.mahasiswaService.getByuuid(uuid);
        // information
        const information = await JSON.parse(options.information!);

        // cari uuid dospem
        const dospem = await pengajuanController.petugasService.getPetugasByNIP(
            information.nip_dosen_pembimbing
        );
        // role masih hardcoded

        await pengajuanController.pengajuanService.changeStatusById(
            result.id,
            Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING
        );
        await pengajuanController.progressService.create({
            idPengajuan: parseInt(result.id),
            role: ERole.DOSEN_PEMBIMBING,
            status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            uuidTujuan: dospem?.uuid,
        });
        // Notifikasi ke Dosen Pembimbing (Update) - non-blocking
        if (dospem?.uuid) {
            pengajuanController.notifyApproverByUuid(
                dospem.uuid,
                {
                    subject: `Ada surat menunggu verifikasi (AK15) [Update]`,
                    html: `Dengan hormat, terdapat surat yang diperbarui dari ${mahasiswa.user?.name || "Pemohon"
                        }  yang menunggu persetujuan Bapak/Ibu selaku Dosen Pembimbing. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                        }`,
                },
                parseInt(result.id)
            ).catch(() => { });
        }
        // create lampiran
        if (options.listLampiran) {
            await pengajuanController.lampiranService.deleteLampiranBySuratMasuk(result.id);
            const urlArray: string[] = options.listLampiran.split(",");
            urlArray.forEach(async (url) => {
                await pengajuanController.lampiranService.createLampiranSuratMasuk(
                    result.id,
                    url
                );
            });
        }

        set.status = 200;
        return createResponse(
            set.status,
            "Pengajuan Surat updated successfully",
            result
        );
    }
}