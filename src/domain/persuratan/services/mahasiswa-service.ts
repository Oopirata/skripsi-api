import db from "../../../infrastructure/database/db";
import { Jenjang, PrismaClient } from "@prisma/client";

export class MahasiswaService {
    constructor(private readonly db: PrismaClient) {}

    public async getByuuid(uuid: string) {
        return await this.db.mahasiswa.findUnique({
            include: {
                user: {
                    select: {
                        name: true
                    }
                },
                prodi : true,
                departemen: true
            },
            where: {
                uuid: uuid
            }
        });
    }

    public async getMahasiswaByNim(nim: string) {
        return await this.db.mahasiswa.findUnique({
            where: {
                nim: nim
            }
        });
    }

    public async getAllAdmin() {
        return await this.db.mahasiswa.findMany({
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        HakAkses: {
                            select: {
                                role: true,
                                roleRef: {
                                    select: {
                                        nama: true
                                    }
                                }
                            }
                        }
                    }
                },
                prodi: true,
                departemen: true,
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

    public async createMahasiswa(data: {
        uuid: string,
        nim: string,
        departemen: string,
        jenjang: string,
        prodi: string,
        tahunMasuk: string,
        alamat: string, 
        no_hp:string, 
        tanggal_lahir: Date, 
        tempat_lahir: string
    }) {

        let id_prodi = null
        let id_departemen = null

        let departemen = await this.db.departemen.findFirstOrThrow({
            where: {
                // transform to title case
                nama_departemen: data.departemen.charAt(0).toUpperCase() 
                    + data.departemen.substring(1).toLowerCase()                
            }
        })

        let prodi = await this.db.programStudi.findFirstOrThrow({
            where: {
                nama_prodi: data.prodi.charAt(0).toUpperCase() 
                    + data.prodi.substring(1).toLowerCase(),
                jenjang: data.jenjang as Jenjang              
            }
        })

        // if(data.departemen.toLowerCase() == "informatika"){
        //     id_departemen = 6
        // }else if(data.departemen.toLowerCase() == "matematika"){
        //     id_departemen = 1
        // }else if(data.departemen.toLowerCase() == "fisika"){
        //     id_departemen = 4
        // } else if(data.departemen.toLowerCase() == "kimia"){
        //     id_departemen = 3
        // } else if(data.departemen.toLowerCase() == "biologi"){
        //     id_departemen = 2
        // }else{
        //     id_departemen = 5   
        // }

        // if  (data.prodi.toLowerCase() == "informatika"){
        //     id_prodi = 1
        // }else if(data.prodi.toLowerCase() == "biologi"){
        //     id_prodi = 9
        // }else if(data.prodi.toLowerCase() == "kimia"){
        //     id_prodi = 3
        // }else if(data.prodi.toLowerCase() == "fisika"){
        //     id_prodi = 4
        // }else if(data.prodi.toLowerCase() == "bioteknologi"){
        //     id_prodi = 10
        // }else if(data.prodi.toLowerCase() == "statistika"){
        //     id_prodi = 8
        // }else{
        //     id_prodi = 6
        // }   

        const dataMahasiswa = {
            uuid: data.uuid,
            nim: data.nim,
            jenjang: data.jenjang,
            tahunMasuk: data.tahunMasuk,
            id_prodi: prodi.id_prodi,
            id_departemen: departemen.id_departemen,
            alamat: data.alamat, 
            no_hp: data.no_hp,
            tanggal_lahir: data.tanggal_lahir,    
            tempat_lahir: data.tempat_lahir,
        }

        return await this.db.mahasiswa.create({ data: dataMahasiswa });
    }

    public async updateMahasiswa(uuid: string, data: {
        nim: string,
        nama:string,
        departemen: string,
        jenjang: string,
        prodi: string,
        tahunMasuk: string,
        alamat: string, 
        no_hp:string, 
        tanggal_lahir: Date, 
        tempat_lahir: string
    }) {
            // Normalize case to avoid mismatches from UI inputs
            const dep = (data.departemen || '').toLowerCase();
            const prod = (data.prodi || '').toLowerCase();

            let id_prodi = null as number | null;
            let id_departemen = null as number | null;

            if (dep === "informatika") {
                id_departemen = 6;
            } else if (dep === "matematika") {
                id_departemen = 1;
            } else if (dep === "fisika") {
                id_departemen = 4;
            } else if (dep === "kimia") {
                id_departemen = 3;
            } else if (dep === "biologi") {
                id_departemen = 2;
            } else {
                id_departemen = 5;
            }

            if (prod === "informatika") {
                id_prodi = 1;
            } else if (prod === "biologi") {
                id_prodi = 9;
            } else if (prod === "kimia") {
                id_prodi = 3;
            } else if (prod === "fisika") {
                id_prodi = 4;
            } else if (prod === "bioteknologi") {
                id_prodi = 10;
            } else if (prod === "statistika") {
                id_prodi = 8;
            } else {
                // default to Informatika-like internal id if unknown
                id_prodi = 6;
            }

            const updateData = {
                nim: data.nim,
                jenjang: data.jenjang,
                tahunMasuk: data.tahunMasuk,
                id_prodi: id_prodi,
                id_departemen: id_departemen,
                alamat: data.alamat, 
                no_hp: data.no_hp,
                tanggal_lahir: data.tanggal_lahir,    
                tempat_lahir: data.tempat_lahir,
            }


        const mahasiswaUpdate =  this.db.mahasiswa.update({
        where: {
            uuid: uuid,
        },
        data: updateData
        });

        const userUpdate =  this.db.user.update({
            where: {
                uuid: uuid,
            },
            data: {
                name: data.nama
            }
            });

        const [mahasiswa] = await this.db.$transaction([mahasiswaUpdate, userUpdate]);

        return mahasiswa;
    }

    public async deleteMahasiswa(uuid: string) {
        try {
            // 1. Delete hak akses first (foreign key constraint)
            await this.db.hakAkses.deleteMany({
                where: { uuid: uuid }
            });

            // 2. Delete mahasiswa
            await this.db.mahasiswa.delete({
                where: { uuid: uuid }
            });

            // 3. Delete user
            await this.db.user.delete({
                where: { uuid: uuid }
            });

            return { message: "Mahasiswa successfully deleted" };
        } catch (error) {
            console.error("Error deleting mahasiswa:", error);
            throw error;
        }
    }

    // Update mahasiswa by admin (allows updating all fields including nama)
    public async updateMahasiswaAdmin(uuid: string, data: {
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
    }) {
        try {
            let updateData: any = {};
            let userUpdateData: any = {};

            // Update mahasiswa data if provided
            if (data.nim) updateData.nim = data.nim;
            if (data.jenjang) updateData.jenjang = data.jenjang;
            if (data.tahunMasuk) updateData.tahunMasuk = data.tahunMasuk;
            if (data.alamat !== undefined) updateData.alamat = data.alamat;
            if (data.no_hp !== undefined) updateData.no_hp = data.no_hp;
            if (data.tanggal_lahir) updateData.tanggal_lahir = data.tanggal_lahir;
            if (data.tempat_lahir) updateData.tempat_lahir = data.tempat_lahir;

            // Handle departemen mapping
            if (data.departemen) {
                const dep = data.departemen.toLowerCase();
                if (dep === "informatika") updateData.id_departemen = 6;
                else if (dep === "matematika") updateData.id_departemen = 1;
                else if (dep === "fisika") updateData.id_departemen = 4;
                else if (dep === "kimia") updateData.id_departemen = 3;
                else if (dep === "biologi") updateData.id_departemen = 2;
                else updateData.id_departemen = 5; // Statistika
            }

            // Handle prodi mapping
            if (data.prodi) {
                const prod = data.prodi.toLowerCase();
                if (prod === "informatika") updateData.id_prodi = 1;
                else if (prod === "biologi") updateData.id_prodi = 9;
                else if (prod === "kimia") updateData.id_prodi = 3;
                else if (prod === "fisika") updateData.id_prodi = 4;
                else if (prod === "bioteknologi") updateData.id_prodi = 10;
                else if (prod === "statistika") updateData.id_prodi = 8;
                else updateData.id_prodi = 6; // Matematika
            }

            // Update user name if provided
            if (data.nama) {
                userUpdateData.name = data.nama;
            }

            // Execute updates in transaction
            const updates: any[] = [];

            if (Object.keys(updateData).length > 0) {
                updates.push(
                    this.db.mahasiswa.update({
                        where: { uuid: uuid },
                        data: updateData
                    })
                );
            }

            if (Object.keys(userUpdateData).length > 0) {
                updates.push(
                    this.db.user.update({
                        where: { uuid: uuid },
                        data: userUpdateData
                    })
                );
            }

            if (updates.length > 0) {
                const [mahasiswa] = await this.db.$transaction(updates);
                return mahasiswa;
            }

            // If no updates, just return current data
            return await this.db.mahasiswa.findUnique({
                where: { uuid: uuid }
            });
        } catch (error) {
            console.error("Error updating mahasiswa (admin):", error);
            throw error;
        }
    }
}