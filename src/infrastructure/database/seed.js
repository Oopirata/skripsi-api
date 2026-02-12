import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

import { parseArgs } from 'node:util'

async function main() {
    try {

        const {
            values: { environment },
        } = parseArgs({ options: { environment: { type: "string" } } })

        switch (environment) {
            case 'development':
                // role
                const roles = [
                    { id: 2, nama: 'supervisor akademik', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 3, nama: 'supervisor kemahasiswaan', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 5, nama: 'dekan', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 6, nama: 'wakil dekan 1', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 7, nama: 'wakil dekan 2', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 8, nama: 'manajer tu', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 9, nama: 'petugas akademik', createdAt: new Date('2025-01-12T04:05:09.892Z'), updatedAt: null, deletedAt: null },
                    { id: 10, nama: 'upa', createdAt: new Date('2025-01-12T04:11:09.508Z'), updatedAt: null, deletedAt: null },
                    { id: 1, nama: 'pemohon', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 4, nama: 'petugas tu', createdAt: new Date('2025-01-10T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 13, nama: 'sekretaris kadep', createdAt: new Date('2025-03-05T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 14, nama: 'kadep', createdAt: new Date('2025-03-05T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                    { id: 26, nama: 'pegawai ukt', createdAt: new Date('2025-05-01T08:57:37.021Z'), updatedAt: null, deletedAt: null },
                ];

                for (const role of roles) {
                    await prisma.role.upsert({
                        where: { id: role.id },
                        update: {
                            nama: role.nama,
                            updatedAt: role.updatedAt,
                            deletedAt: role.deletedAt,
                        },
                        create: {
                            id: role.id,
                            nama: role.nama,
                            createdAt: role.createdAt,
                            updatedAt: role.updatedAt,
                            deletedAt: role.deletedAt,
                        },
                    });
                }

                // user
                const users = [
                    { uuid: '1234567', name: 'Attaf Riski', email: 'atafriski27@gmail.com', password: '123456', createdAt: new Date('2025-01-10T08:11:12.823Z'), updatedAt: null, deletedAt: null },
                    { uuid: '12', name: 'spv akademik', email: 'spvakademik@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '123', name: 'wd2', email: 'wd2@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '1234', name: 'wd1', email: 'wd1@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '12345', name: 'dekan', email: 'dekan@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '123456', name: 'mtu', email: 'mtu@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '34567', name: 'upa', email: 'upa@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '567', name: 'petugas akademik', email: 'petugasakademik@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '234567', name: 'petugastu', email: 'petugastu@gmail.com', password: '123456', createdAt: new Date('2025-01-12T04:06:13.221Z'), updatedAt: null, deletedAt: null },
                    { uuid: '5673', name: 'petugas akademik 2', email: 'petugasakademik2@gmail.com', password: '123456', createdAt: new Date('2025-01-13T16:40:25.888Z'), updatedAt: null, deletedAt: null },
                    { uuid: '5678', name: 'sekretaris kadep', email: 'sekrekadep@gmail.com', password: '123456', createdAt: new Date('2025-01-13T16:40:25.888Z'), updatedAt: null, deletedAt: null },
                    { uuid: '56789', name: 'kadep', email: 'kadep@gmail.com', password: '123456', createdAt: new Date('2025-01-13T16:40:25.888Z'), updatedAt: null, deletedAt: null },
                    { uuid: 'ukt-001', name: 'Pegawai UKT Monitoring', email: 'oky@staff.undip.ac.id', password: 'password123', createdAt: new Date(), updatedAt: null, deletedAt: null },
                ];

                for (const user of users) {
                    await prisma.user.upsert({
                        where: { uuid: user.uuid },
                        update: {
                            name: user.name,
                            email: user.email,
                            password: user.password,
                            updatedAt: user.updatedAt,
                            deletedAt: user.deletedAt,
                        },
                        create: {
                            uuid: user.uuid,
                            name: user.name,
                            email: user.email,
                            password: user.password,
                            createdAt: user.createdAt,
                            updatedAt: user.updatedAt,
                            deletedAt: user.deletedAt,
                        },
                    });
                }

                // hak akses
                const hakAksesRecords = [
                    { id: 1, uuid: '1234567', role: 1, createdAt: new Date('2025-01-12T04:08:22.118Z'), updatedAt: null, deletedAt: null },
                    { id: 2, uuid: '12', role: 2, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 3, uuid: '123', role: 7, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 4, uuid: '1234', role: 6, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 5, uuid: '12345', role: 5, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 6, uuid: '123456', role: 8, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 7, uuid: '234567', role: 4, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 8, uuid: '34567', role: 10, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 9, uuid: '567', role: 9, createdAt: new Date('2025-01-12T04:12:02.678Z'), updatedAt: null, deletedAt: null },
                    { id: 10, uuid: '5673', role: 9, createdAt: new Date('2025-01-13T16:40:31.275Z'), updatedAt: null, deletedAt: null },
                    { id: 13, uuid: '5678', role: 13, createdAt: new Date('2025-01-13T16:40:31.275Z'), updatedAt: null, deletedAt: null },
                    { id: 14, uuid: '56789', role: 14, createdAt: new Date('2025-01-13T16:40:31.275Z'), updatedAt: null, deletedAt: null },
                        { id: 15, uuid: 'ukt-001', role: 26, createdAt: new Date(), updatedAt: null, deletedAt: null },
                ];

                for (const record of hakAksesRecords) {
                    await prisma.hakAkses.upsert({
                        where: { id: record.id },
                        update: {
                            role: record.role,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                        },
                        create: {
                            uuid: record.uuid,
                            role: record.role,
                            createdAt: record.createdAt,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                        },
                    });
                }

                // master surat
                const masterSurats = [
                    { id: 'AK.015', nama_surat: 'Surat Pengantar PKL', schema: '{}', createdAt: new Date('2025-01-06T09:33:51.965Z'), updatedAt: null, deletedAt: null },
                    { id: 'ak15', nama_surat: 'Surat Pengantar PKL', schema: '{}', createdAt: new Date('2025-01-12T12:06:07.146Z'), updatedAt: null, deletedAt: null },
                ];

                for (const masterSurat of masterSurats) {
                    await prisma.masterSurat.upsert({
                        where: { id: masterSurat.id },
                        update: {
                            nama_surat: masterSurat.nama_surat,
                            schema: masterSurat.schema,
                            updatedAt: masterSurat.updatedAt,
                            deletedAt: masterSurat.deletedAt,
                        },
                        create: {
                            id: masterSurat.id,
                            nama_surat: masterSurat.nama_surat,
                            schema: masterSurat.schema,
                            createdAt: masterSurat.createdAt,
                            updatedAt: masterSurat.updatedAt,
                            deletedAt: masterSurat.deletedAt,
                        },
                    });
                }

                // mahasiswa
                const mahasiswaRecords = [
                    { nim: '24060121120005', uuid: '1234567', createdAt: new Date('2025-01-12T11:54:41.612Z'), updatedAt: null, deletedAt: null },
                ];

                for (const record of mahasiswaRecords) {
                    await prisma.mahasiswa.upsert({
                        where: { nim: record.nim },
                        update: {
                            uuid: record.uuid,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                        },
                        create: {
                            nim: record.nim,
                            uuid: record.uuid,
                            createdAt: record.createdAt,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                        },
                    });
                }

                // pegawai
                const pegawaiRecords = [
                    { nip: '123456789', uuid: '12345', createdAt: new Date('2025-01-13T18:17:43.237Z'), updatedAt: null, deletedAt: null, jabatan: 'Dekan' },
                    { nip: '9876543', uuid: '123', createdAt: new Date('2025-01-13T18:17:46.813Z'), updatedAt: null, deletedAt: null, jabatan: 'Wakil Dekan II' },
                    { nip: '7654567', uuid: '1234', createdAt: new Date('2025-01-13T18:17:46.813Z'), updatedAt: null, deletedAt: null, jabatan: 'Wakil Dekan I' },
                    { nip: '9387434', uuid: '123456', createdAt: new Date('2025-01-19T14:49:23.934Z'), updatedAt: null, deletedAt: null, jabatan: 'Manajer TU' },
                    { nip: '12934092', uuid: '12', createdAt: new Date('2025-01-19T14:49:23.934Z'), updatedAt: null, deletedAt: null, jabatan: 'Supervisor Akademik' },
                    { nip: '1234', uuid: '567', createdAt: new Date('2025-01-13T18:17:43.237Z'), updatedAt: null, deletedAt: null, jabatan: 'Pegawai Akademik' },
                    { nip: '123', uuid: '5673', createdAt: new Date('2025-01-13T18:17:46.813Z'), updatedAt: null, deletedAt: null, jabatan: 'Pegawai Akademik' },
                    { nip: '12345', uuid: '5678', createdAt: new Date('2025-01-13T18:17:46.813Z'), updatedAt: null, deletedAt: null, jabatan: 'Sekretaris Kadep' },
                    { nip: '123456', uuid: '56789', createdAt: new Date('2025-01-13T18:17:46.813Z'), updatedAt: null, deletedAt: null, jabatan: 'Kadep' }

                ];

                for (const record of pegawaiRecords) {
                    await prisma.pegawai.upsert({
                        where: { nip: record.nip },
                        update: {
                            uuid: record.uuid,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                            jabatan: record.jabatan,
                        },
                        create: {
                            nip: record.nip,
                            uuid: record.uuid,
                            createdAt: record.createdAt,
                            updatedAt: record.updatedAt,
                            deletedAt: record.deletedAt,
                            jabatan: record.jabatan,
                        },
                    });
                }



                break
            case 'test':
                /** data for your test environment */
                break
            default:
                break
        }
    } catch (e) {
        console.log(e)
    }
}

main()
    .catch((e) => {
        console.error('Failed to seed database:', e)
        process.exit(1)
    })
    .finally(async () => {
        console.log('Cleaning up...')
        await prisma.$disconnect()
    })