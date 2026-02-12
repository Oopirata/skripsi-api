import { Prisma } from "@prisma/client";
import db from "../../../infrastructure/database/db";
import { Logger } from "../../../utils/logger";



export abstract class ClearTest {
    public static thatOneMahasiswaUUID = '019a05af-a475-797f-9187-faec5d865d39';

    // 019a05af-a475-797f-9187-faec5d865d39
    public static toBeDeletedUUIDs = [
        "019a05af-a475-7d65-94b2-ead827bc3b32",
        "019a05af-a475-7a76-aeee-20d7bb08893f",
        "019a05af-a475-781e-ad9f-fc60a0219473",
        "019a05af-a475-740d-a971-e9ae731449e3",
        "019a05af-a475-759b-ba74-daad625cd81e",
        "019a05af-a475-7efc-aaf8-82ac174ea01c",
        "019a05af-a475-7f53-ad5a-de1ff7181f2d",
        "019a05af-a475-769b-9083-4d8a45560d45",
        "019a05af-a475-7e5c-bb48-72fa46aae733",
        "019a05af-a475-74bd-a921-e6ebf48f5ccf",
        "019a05af-a475-7201-8dee-8155a6267775",
        "019a05af-a475-769e-b010-7b283aab81b7",
        "019a05af-a475-75ce-b106-a36dbe323f8d",
        "019a05af-a475-7a3f-a2d0-6638cf16ee06",
        "019a05af-a475-7baa-bcfb-188073ea27ab",
        "019a05af-a475-7021-a37f-dd0b0d51ee58",
        "019a05af-a475-7265-bcca-bd2a79812666",
        "019a05af-a475-71a4-9fdb-56dade9632de"
    ];


    public static async Clear() {
        this.ClearHakAkses();
        this.ClearPegawai();
        this.ClearMahasiswa();
        this.ClearUser();

    }

    private static async ClearHakAkses() {
        // clear hak akses
        try {
            const result = await db.hakAkses.deleteMany({
                where: {
                    uuid: {
                        in: [...this.toBeDeletedUUIDs, this.thatOneMahasiswaUUID]
                    },
                },
            });

            Logger.Log(`Deleted ${result.count} HakAkses test records.`);
        } catch (err) {
            console.error("Error deleting HakAkses test records:", err);
        }
    }

    private static async ClearPegawai() {
        try {
            const result = await db.pegawai.deleteMany({
                where: {
                    uuid: { in: this.toBeDeletedUUIDs },
                },
            });

            Logger.Log(`Deleted ${result.count} Pegawai test records (cascade handled by schema).`);
        } catch (err) {
            console.error("Error deleting Pegawai test records:", err);
        }
    }

    private static async ClearMahasiswa() {
        try {
            const result = await db.mahasiswa.deleteMany({
                where: {
                    uuid: this.thatOneMahasiswaUUID,
                },
            });

            Logger.Log(`Deleted ${result.count} Mahasiswa test records (cascade handled by schema).`);
        } catch (err) {
            console.error("Error deleting Mahasiswa test records:", err);
        }
    }

    private static async ClearUser() {
        try {
            const uuidsToDelete = [...this.toBeDeletedUUIDs, this.thatOneMahasiswaUUID];

            const result = await db.user.deleteMany({
                where: {
                    uuid: { in: uuidsToDelete },
                },
            });

            Logger.Log(`Deleted ${result.count} User test records (cascade handled by schema).`);
        } catch (err) {
            console.error("Error deleting User test records:", err);
        }
    }

}