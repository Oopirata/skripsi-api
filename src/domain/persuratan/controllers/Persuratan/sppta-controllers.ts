import { Status } from "@prisma/client";
import { createResponse } from "../../../../utils/responseHelper";
import { PengajuanController } from "../pengajuan-surat-controller";
import { GenericSurat } from "./_generic-surat";
import { ERole } from "../../../../utils/enumRole";
import { Logger } from "../../../../utils/logger";
import { ILampiran } from "../../../../utils/data";



export class SPPTAController implements GenericSurat {
    
    key = "sppta";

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

        // Flow SPPTA: Jika mahasiswa mengirimkan mapping pembimbing saat pengajuan,
        // simpan mapping tersebut lalu arahkan langsung ke Dosen Pembimbing 1.
        const bodyAny = options as any;
        const pembimbing1_uuid: string | undefined =
            bodyAny?.pembimbing1_uuid;
        const pembimbing2_uuid: string | null | undefined =
            bodyAny?.pembimbing2_uuid ?? null;

        // Jika user mengirim mapping di form, simpan/upsert terlebih dahulu
        if (pembimbing1_uuid) {
            if (pembimbing2_uuid && pembimbing2_uuid === pembimbing1_uuid) {
                return createResponse(
                    400,
                    "Pembimbing 1 dan Pembimbing 2 tidak boleh sama"
                );
            }
            await pengajuanController.mappingService.upsertMapping({
                uuid_mahasiswa: mahasiswa.uuid,
                pembimbing1_uuid,
                pembimbing2_uuid: pembimbing2_uuid ?? null,
            });
        }

        // Cek mapping dosen pembimbing (baik yang sudah ada sebelumnya maupun yang baru di-upsert)
        const existingMapping = await pengajuanController.mappingService.getByMahasiswaUuid(
            mahasiswa.uuid
        );

        const baseData = {
            uuid_mahasiswa: mahasiswa.uuid,
            nim_mahasiswa: mahasiswa.nim || undefined,
            ...options,
        } as any;

        // Jika mapping ada, langsung ke Pembimbing 1
        if (existingMapping?.pembimbing1_uuid) {
            baseData.status = Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING;
            const result = await pengajuanController.pengajuanService.create(baseData);

            if (result) {
                // progress ke pembimbing 1
                await pengajuanController.progressService.create({
                    idPengajuan: parseInt(result.id),
                    role: ERole.DOSEN_PEMBIMBING,
                    status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                    uuidTujuan: existingMapping.pembimbing1_uuid,
                });
                // Notifikasi ke Pembimbing 1 (non-blocking)
                pengajuanController.notifyApproverByUuid(
                    existingMapping.pembimbing1_uuid,
                    {
                        subject: `Ada surat menunggu verifikasi (SPPTA)`,
                        html: `Dengan hormat, terdapat surat dari ${mahasiswa.user?.name || "Pemohon"
                            }  yang menunggu persetujuan Bapak/Ibu selaku Dosen Pembimbing 1. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                            }`,
                    },
                    parseInt(result.id)
                ).catch(() => { });

                // lampiran
                let lampiranCount = 0;
                if (options.listLampiran) {
    
                    Logger.Log(options.listLampiran)
                    
                    // new lampiran way to request (have label in it listLampiran is in JSON)
                    try {
                        let lampirans = JSON.parse(options.listLampiran) as Array<ILampiran>;
                        Logger.Log(lampirans)
                        for (const lampiran of lampirans) {
                            await pengajuanController.lampiranService.createLampiranSuratMasuk(
                                result.id,
                                lampiran.file,
                                lampiran.label
                            );
                        }
                    } catch (e: unknown) {
                        // const urlArray: string[] = options.listLampiran.split(",");
                        // for (const url of urlArray) {
                        //     if (url.trim()) {
                        //         await pengajuanController.lampiranService.createLampiranSuratMasuk(
                        //             suratMasuk.id,
                        //             url.trim()
                        //         );
                        //         lampiranCount++;
                        //     }
                        // }
                        // console.log(
                        //     `--> ${lampiranCount} lampiran berhasil ditambahkan ke surat masuk.`
                        // );
                    }
                }

                set.status = 201;
                return createResponse(201, "Pengajuan SPPTA dibuat", result);
            }
        }

        // Jika mapping tidak ada, kirim ke Dosen Koordinator (role 22)
        baseData.status = Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR;
        const result = await pengajuanController.pengajuanService.create(baseData);
        if (result) {
            // cari dosen koordinator per departemen
            const koor =
                await pengajuanController.petugasService.getPetugasByDepartemenAndRole(
                    mahasiswa.id_prodi !== null
                        ? mahasiswa.id_prodi.toString()
                        : "",
                    22
                );
            await pengajuanController.progressService.create({
                idPengajuan: parseInt(result.id),
                role: ERole.DOSEN_KOORDINATOR,
                status: Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
                uuidTujuan: koor?.uuid,
            });
            // Notifikasi ke Dosen Koordinator (non-blocking)
            if (koor?.uuid) {
                pengajuanController.notifyApproverByUuid(
                    koor.uuid,
                    {
                        subject: `Ada surat menunggu verifikasi (SPPTA)`,
                        html: `Dengan hormat, terdapat surat dari ${mahasiswa.user?.name || "Pemohon"
                            } yang menunggu persetujuan Bapak/Ibu selaku Dosen Koordinator. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL
                            }`,
                    },
                    parseInt(result.id)
                ).catch(() => { });
            }

            if (options.listLampiran) {
                const urlArray: string[] = options.listLampiran.split(",");
                for (const url of urlArray) {
                    if (url.trim()) {
                        await pengajuanController.lampiranService.createLampiranSuratMasuk(
                            result.id,
                            url.trim()
                        );
                    }
                }
            }
            set.status = 201;
            return createResponse(
                201,
                "Pengajuan SPPTA dibuat (menunggu mapping koordinator)",
                result
            );
        }
    }

    public async handleUpdate(uuid: string, idPengajuan: number, options: { tipe_suratId?: string; information?: string; listLampiran?: string; }, set: any, pengajuanController: PengajuanController): Promise<any> {
        throw new Error("Method not implemented.");
    }
}