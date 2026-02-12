import { hitungJumlahSemester } from "../../../utils/cariSemesterIni";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { HakAksesService } from "../services/hakakses-service";
import { MahasiswaService } from "../services/mahasiswa-service";
import { UserService } from "../services/user-service";
import { randomUUIDv7 } from "bun";

export class MahasiswaController {
    private mahasiswaService: MahasiswaService;
    private userService: UserService;
    private hakAksesService: HakAksesService;

    constructor(mahasiswaService: MahasiswaService, userService: UserService, hakAksesService: HakAksesService) {
        this.mahasiswaService = mahasiswaService;
        this.userService = userService;
        this.hakAksesService = hakAksesService;
    }

    public async daftarMahasiswa(
        options: {
            emailSso: string, 
            nim: string, 
            nama: string, 
            departemen: string, 
            jenjang: string, 
            prodi: string, 
            tahunMasuk: string, 
            alamat: string, 
            no_hp: string, 
            tanggal_lahir: Date, 
            tempat_lahir: string
        }, 
        set: any
    ) {
        let userCreated = null;
        let mahasiswaCreated = null;

        try {
            const findUser = await this.userService.getUserByEmail(options.emailSso);
            if (findUser) {
                return handleError({message: `Email ${options.emailSso} sudah digunakan oleh pengguna lain. Silakan gunakan email yang berbeda.`, code: 400}, set);
            }

            const findMahasiswa = await this.mahasiswaService.getMahasiswaByNim(options.nim);
            if (findMahasiswa) {
                return handleError({message: `NIM ${options.nim} sudah terdaftar dalam sistem. Silakan periksa kembali NIM yang diinput.`, code: 400}, set);
            }

            const bcryptHash = await Bun.password.hash(
                process.env.DEFAULT_PASSWORD || "rumitpassword123"
            );

            userCreated = await this.userService.createUser({
                uuid: randomUUIDv7(),
                name: options.nama,
                email: options.emailSso,
                password: bcryptHash,
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            if (!userCreated) {
                throw new Error("Failed to create user");
            }

            const dataMahasiswa = {
                uuid: userCreated.uuid,
                nim: options.nim,
                departemen: options.departemen,
                jenjang: options.jenjang as any, // Cast to bypass TypeScript error
                prodi: options.prodi,
                tahunMasuk: options.tahunMasuk,
                alamat: options.alamat, 
                no_hp: options.no_hp, 
                tanggal_lahir: options.tanggal_lahir, 
                tempat_lahir: options.tempat_lahir
            };

            mahasiswaCreated = await this.mahasiswaService.createMahasiswa(dataMahasiswa);

            if (!mahasiswaCreated) {
                throw new Error("Failed to create mahasiswa");
            }

            // 5. Create hak akses
            const hakAksesCreated = await this.hakAksesService.createHakAkses(
                userCreated.uuid, 
                1
            );

            if (!hakAksesCreated) {
                throw new Error("Failed to create hak akses");
            }

            // Success!
            return createResponse(201, "Created", mahasiswaCreated, set);

        } catch (err: any) {
            console.error("Error in daftarMahasiswa:", err);

            // Rollback: Delete created records
            if (mahasiswaCreated) {
                try {
                    await this.mahasiswaService.deleteMahasiswa(mahasiswaCreated.uuid);
                    console.log("Rolled back mahasiswa creation");
                } catch (rollbackErr) {
                    console.error("Failed to rollback mahasiswa:", rollbackErr);
                }
            }

            if (userCreated) {
                try {
                    await this.userService.deleteUser(userCreated.uuid);
                    console.log("Rolled back user creation");
                } catch (rollbackErr) {
                    console.error("Failed to rollback user:", rollbackErr);
                }
            }

            return handleError(err, set);
        }
    }


    public async getMahasiswaByuuid(uuid: string, set: any) {
        try {
            const result = await this.mahasiswaService.getByuuid(uuid)
            if (result) {
                const tahunMasukNum = result?.tahunMasuk ? parseInt(String(result.tahunMasuk), 10) : NaN;
                const semester = Number.isFinite(tahunMasukNum) ? hitungJumlahSemester(tahunMasukNum) : undefined;
                set.status = 200;
                return createResponse(200, "Success", { ...result, semester });
            }
        } catch (err: any) {
            return createResponse(500, err)
        }
    }

    public async updateProfileMahasiswa(uuid : string, options: {nim: string, nama:string, departemen: string, jenjang: string, prodi: string, tahunMasuk: string, alamat: string, no_hp: string, tanggal_lahir: Date, tempat_lahir: string}, set: any){
        try {
            const resultUpdate = await this.mahasiswaService.updateMahasiswa(uuid, options)
            if(resultUpdate){
                set.status = 200;
                return createResponse(200, "Success", resultUpdate)
            }
        } catch (err: any){
            return createResponse(500, err)
        }
    }

    // Admin: get all mahasiswa
    public async getAllAdmin(set: any) {
        try {
            const result = await this.mahasiswaService.getAllAdmin();
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    // Admin: delete mahasiswa
    public async deleteMahasiswaAdmin(uuid: string, set: any) {
        try {
            const result = await this.mahasiswaService.deleteMahasiswa(uuid);
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

    // Admin: update mahasiswa
    public async updateMahasiswaAdmin(uuid: string, options: {
        nim?: string,
        nama?: string,
        departemen?: string,
        jenjang?: string,
        prodi?: string,
        tahunMasuk?: string,
        alamat?: string,
        no_hp?: string,
        tanggal_lahir?: Date,
        tempat_lahir?: string
    }, set: any) {
        try {
            const result = await this.mahasiswaService.updateMahasiswaAdmin(uuid, options);
            set.status = 200;
            return createResponse(200, "Success", result);
        } catch (err: any) {
            return handleError(err, set);
        }
    }

}