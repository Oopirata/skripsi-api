import { PengajuanController } from "../pengajuan-surat-controller";



export interface GenericSurat {
    key: string;
    handleCreate (
        uuid: string,
        options: {
            tipe_suratId?: string;
            information?: string;
            listLampiran?: string;
        },
        set: any,
        pengajuanController: PengajuanController
    ) : Promise<any>;
    handleUpdate(
        uuid: string,
        idPengajuan: number,
        options: {
        tipe_suratId?: string;
        information?: string;
        listLampiran?: string;
        },
        set: any,
        pengajuanController: PengajuanController
    ) : Promise<any>;
}