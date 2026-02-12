import { Status } from "@prisma/client";
import { ERole } from "./enumRole";

export interface RoleMapping {
    onStatusDisetujui: Status;
    onMenungguVerifikasi: Status;

    dashboardFilter: Array<Status>;
    historyExcludeStatus: Array<Status>;
    
    // defaultRoleTujuan: RoleMapping;
    // exceptionRoleTujuanOnSurat: Map<EMasterSurat, RoleMapping>;
}

export const MappingRole: Map<ERole, RoleMapping> = new Map([
    [
        ERole.PEMOHON,
        {

            onStatusDisetujui: Status.DISETUJUI_PEMOHON,
            onMenungguVerifikasi: Status.DISETUJUI,

            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_PEMOHON,
                Status.PERLU_DIREVISI_PEMOHON
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_PEMOHON,
                Status.PERLU_DIREVISI_PEMOHON,
            ]



            // defaultRoleTujuan: 
        }
    ],
    [
        ERole.SUPERVISOR_AKADEMIK,
        {
            onStatusDisetujui: Status.DISETUJUI_SUPERVISOR_AKADEMIK,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
                Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
                // Status.PENGAJUAN_MENUNGGU_PERSETUJUAN_SUPERVISOR_AKADEMIK
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_AKADEMIK,
                Status.PERLU_DIREVISI_SUPERVISOR_AKADEMIK,
            ]

        }
    ],
    [
        ERole.SUPERVISOR_KEMAHASISWAAN,
        {
            onStatusDisetujui: Status.DISETUJUI_SUPERVISOR_KEMAHASISWAAN,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
                Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_KEMAHASISWAAN,
                Status.PERLU_DIREVISI_SUPERVISOR_KEMAHASISWAAN,
            ]
        }
    ],
    [
        ERole.PETUGAS_TU,
        {
            onStatusDisetujui: Status.DISETUJUI_PETUGAS_TU,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_PETUGAS_TU,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_PETUGAS_TU,
                Status.PERLU_DIREVISI_PETUGAS_TU
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_PETUGAS_TU,
                Status.PERLU_DIREVISI_PETUGAS_TU,
            ]
        }
    ],
    [
        ERole.DEKAN,
        {
            onStatusDisetujui: Status.DISETUJUI_DEKAN,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_DEKAN,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_DEKAN,
                Status.PERLU_DIREVISI_DEKAN
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_DEKAN,
                Status.PERLU_DIREVISI_DEKAN,
            ]
        }
    ],
    [
        ERole.WAKIL_DEKAN_1,
        {
            onStatusDisetujui: Status.DISETUJUI_WAKIL_DEKAN_1,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
                Status.PERLU_DIREVISI_WAKIL_DEKAN_1
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_1,
                Status.PERLU_DIREVISI_WAKIL_DEKAN_1,
            ]
        }
    ],
    [
        ERole.WAKIL_DEKAN_2,
        {
            onStatusDisetujui: Status.DISETUJUI_WAKIL_DEKAN_2,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
                Status.PERLU_DIREVISI_WAKIL_DEKAN_2
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_WAKIL_DEKAN_2,
                Status.PERLU_DIREVISI_WAKIL_DEKAN_2,
            ]
        }
    ],
    [
        ERole.MANAJER_TU,
        {
            onStatusDisetujui: Status.DISETUJUI_MANAJER_TU,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_MANAJER_TU,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_MANAJER_TU,
                Status.PERLU_DIREVISI_MANAJER_TU
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_MANAJER_TU,
                Status.PERLU_DIREVISI_MANAJER_TU,
            ]
        }
    ],
    [
        ERole.PETUGAS_AKADEMIK,
        {
            onStatusDisetujui: Status.DISETUJUI_PETUGAS_AKADEMIK,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK,
                Status.PERLU_DIREVISI_PETUGAS_AKADEMIK,
                // Status.PENGAJUAN_MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_PETUGAS_AKADEMIK
            ]
        }
    ],
    [
        ERole.UPA,
        {
            onStatusDisetujui: Status.DISETUJUI_UPA,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_UPA,
            dashboardFilter: [
                Status.PENOMORAN,
                // Status.KEUANGAN_MENUNGGU_VERIFIKASI_UPA, 
                // Status.UPA_MENUNGGU_VERIFIKASI_UPA
            ],
            historyExcludeStatus: [
                Status.PENOMORAN
            ]
        }
    ],
    // [
    //     ERole.PEMOHON, // TODO: BENERIN TAMBAHIN STATUS PUSTAKAWAN UNTUK BERKAS WISUDA / AK009
    //     {
    //         onStatusDisetujui: Status.DISETUJUI_PUSTAKAWAN,
    //         onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_PUSTAKAWAN,
    //         dashboardFilter: [
    //             Status.PENGAJUAN_MENUNGGU_VERIFIKASI_PUSTAKAWAN
    //         ],
    //     }
    // ],
    [
        ERole.DOSEN_PEMBIMBING,
        {
            onStatusDisetujui: Status.DISETUJUI_DOSEN_PEMBIMBING,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                Status.PERLU_DIREVISI_DOSEN_PEMBIMBING
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
                Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
            ]
        }
    ],
    [
        ERole.DOSEN_KOORDINATOR,
        {
            onStatusDisetujui: Status.DISETUJUI_DOSEN_KOORDINATOR,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
                Status.PERLU_DIREVISI_DOSEN_KOORDINATOR
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR,
                Status.PERLU_DIREVISI_DOSEN_KOORDINATOR,
            ]
        }
    ],
    [
        ERole.KETUA_PRODI,
        {
            onStatusDisetujui: Status.DISETUJUI_KAPRODI,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_KAPRODI,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_KAPRODI,
                Status.PERLU_DIREVISI_KAPRODI
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_KAPRODI,
                Status.PERLU_DIREVISI_KAPRODI,
            ]
        }
    ],
    [
        ERole.ADMIN_DEPARTEMEN,
        {
            onStatusDisetujui: Status.DISETUJUI_ADMIN_DEPARTEMEN,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
                Status.PERLU_DIREVISI_ADMIN_DEPARTEMEN
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN,
                Status.PERLU_DIREVISI_ADMIN_DEPARTEMEN,
            ]
        }
    ],
    [
        ERole.KETUA_DEPARTEMEN,
        {
            onStatusDisetujui: Status.DISETUJUI_KADEP,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_KADEP,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_KADEP,
                Status.PERLU_DIREVISI_KADEP
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_KADEP,
                Status.PERLU_DIREVISI_KADEP,
            ]
        }
    ],
    [
        ERole.SUPERVISOR_SUMBERDAYA,
        {
            onStatusDisetujui: Status.DISETUJUI_SUPERVISOR_SUMBERDAYA,
            onMenungguVerifikasi: Status.MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
            dashboardFilter: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
                Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
            ],
            historyExcludeStatus: [
                Status.MENUNGGU_VERIFIKASI_SUPERVISOR_SUMBERDAYA,
                Status.PERLU_DIREVISI_SUPERVISOR_SUMBERDAYA,
            ]
        }
    ],
]);