import Elysia from "elysia";
import { MahasiswaController } from "../../../domain/persuratan/controllers/mahasiswa-controller";
import { MahasiswaService } from "../../../domain/persuratan/services/mahasiswa-service";
import db from "../../database/db";
import { jwtPlugin } from "../../../utils/jwt";
import { PetugasController } from "../../../domain/persuratan/controllers/petugas-controller";
import { PetugasService } from "../../../domain/persuratan/services/petugas-service";
import { UserService } from "../../../domain/persuratan/services/user-service";
import { HakAksesService } from "../../../domain/persuratan/services/hakakses-service";
import { DepartemenService } from "../../../domain/persuratan/services/departemen-service";
import { DepartemenController } from "../../../domain/persuratan/controllers/departemen-controller";
import { ProgramStudiService } from "../../../domain/persuratan/services/program-studi-service";
import { ProgramStudiController } from "../../../domain/persuratan/controllers/program-studi-controller";

class PegawaiRoutes {
    private pegawaiController: PetugasController;
    constructor(private app: Elysia) {
        const petugasService = new PetugasService(db)
        this.pegawaiController = new PetugasController(petugasService)
    }

    private getPetugasByRole = ({ params: { roleId }, set }: { params: any, set: any }) => this.pegawaiController.getPetugasByRole(parseInt(roleId), set)
    private getPetugasByRoles = ({ body, set }: { body: any, set: any }) => this.pegawaiController.getPegawaiByRoles(body, set)
    private getAllDataPetugasByuuid = ({ params: { uuid },  set }: { params: any, set: any }) => this.pegawaiController.getAllDataPetugasByuuid(uuid, set)

    //add api from teja
    private getPetugasByProdiAndRole = ({ params: { roleId, id_prodi },  set }: { params: any, set: any }) => this.pegawaiController.getPetugasByProdiAndRole(parseInt(roleId), id_prodi , set) 
    private getPetugasByDepartemenAndRole = ({ params: { roleId, id_departemen },  set }: { params: any, set: any }) => this.pegawaiController.getPetugasByDepartemenAndRole(parseInt(roleId), id_departemen , set)
    private createPetugas = ({ body, set }: { body: any, set: any }) => this.pegawaiController.createPetugas(body, set)
    private getPegawaiByEmail = ({ params: { email },  set }: { params: any, set: any }) => this.pegawaiController.getPegawaiByEmail(email, set)
    private updatePetugas = ({ params: { uuid }, body, set }: { params: any, body: any, set: any }) => this.pegawaiController.updatePetugas(uuid, body, set)
    private getAllDataPetugas = ({ set }: { set: any }) => this.pegawaiController.getAllDataPetugas(set)
    private getHakAksesByUuid = ({ params: { uuid },  set }: { params: any, set: any }) => this.pegawaiController.getHakAksesByUuid(uuid, set)
    private deleteHakAkses = ({ params: { uuid }, body, set }: { params: any, body: any, set: any }) => this.pegawaiController.deleteHakAkses(uuid, body, set)  
    private updateHakAkses = ({ params: { uuid }, body, set }: { params: any, body: any, set: any }) => this.pegawaiController.updateHakAkses(uuid, body, set)
    private deletePetugas = ({ params: { uuid }, set }: { params: any, set: any }) => this.pegawaiController.deletePetugas(uuid, set)

    public initializeRoutes() {
        this.app.group('/pegawai', (app) => app
            .derive(async ({ authorize }) => {
                const user = await authorize();
                return { user };
            })
            .get('/:roleId', this.getPetugasByRole)
            .post('/daftar-pegawai', this.getPetugasByRoles)
            .get('/prodi/:roleId/:id_prodi', this.getPetugasByProdiAndRole)
            .get('/departemen/:roleId/:id_departemen', this.getPetugasByDepartemenAndRole)
            .post('/create-pegawai', this.createPetugas)
            .get('/allData/:uuid', this.getAllDataPetugasByuuid)
            .get('/detail/:email', this.getPegawaiByEmail)
            .patch('/update-profile/:uuid', this.updatePetugas)
            .get('/all-data', this.getAllDataPetugas)
            .get('/hakakses/:uuid', this.getHakAksesByUuid)
            .delete('/hakakses/:uuid', this.deleteHakAkses)
            .patch('/hakakses/:uuid', this.updateHakAkses)
            .delete('/:uuid', this.deletePetugas)
        );
    }

}

class DepartemenRoutes {
    private departemenController: DepartemenController;
    constructor(private app: Elysia) {
        const departemenService = new DepartemenService(db);
        this.departemenController = new DepartemenController(departemenService);
    }

    private getAllDepartemen = ({ set }: { set: any }) => this.departemenController.getAllDepartemen(set);
    private getDepartemenById = ({ params: { id_departemen }, set }: { params: any, set: any }) =>
        this.departemenController.getDepartemenById(parseInt(id_departemen), set);
    private createDepartemen = ({ body, set }: { body: any, set: any }) =>
        this.departemenController.createDepartemen(body, set);
    private updateDepartemen = ({ params: { id_departemen }, body, set }: { params: any, body: any, set: any }) =>
        this.departemenController.updateDepartemen(parseInt(id_departemen), body, set);
    private deleteDepartemen = ({ params: { id_departemen }, set }: { params: any, set: any }) =>
        this.departemenController.deleteDepartemen(parseInt(id_departemen), set);

    public initializeRoutes() {
        this.app.group('/departemen', (app) => app
            .derive(async ({ authorize }) => {
                const user = await authorize();
                return { user };
            })
            .get('/', this.getAllDepartemen)
            .get('/:id_departemen', this.getDepartemenById)
            .post('/', this.createDepartemen)
            .patch('/:id_departemen', this.updateDepartemen)
            .delete('/:id_departemen', this.deleteDepartemen)
        );
    }
}

class ProgramStudiRoutes {
    private programStudiController: ProgramStudiController;
    constructor(private app: Elysia) {
        const programStudiService = new ProgramStudiService(db);
        this.programStudiController = new ProgramStudiController(programStudiService);
    }

    private getAllProgramStudi = ({ set }: { set: any }) => this.programStudiController.getAllProgramStudi(set);
    private getProgramStudiById = ({ params: { id_prodi }, set }: { params: any, set: any }) =>
        this.programStudiController.getProgramStudiById(parseInt(id_prodi), set);
    private createProgramStudi = ({ body, set }: { body: any, set: any }) =>
        this.programStudiController.createProgramStudi(body, set);
    private updateProgramStudi = ({ params: { id_prodi }, body, set }: { params: any, body: any, set: any }) =>
        this.programStudiController.updateProgramStudi(parseInt(id_prodi), body, set);
    private deleteProgramStudi = ({ params: { id_prodi }, set }: { params: any, set: any }) =>
        this.programStudiController.deleteProgramStudi(parseInt(id_prodi), set);

    public initializeRoutes() {
        this.app.group('/program-studi', (app) => app
            .derive(async ({ authorize }) => {
                const user = await authorize();
                return { user };
            })
            .get('/', this.getAllProgramStudi)
            .get('/:id_prodi', this.getProgramStudiById)
            .post('/', this.createProgramStudi)
            .patch('/:id_prodi', this.updateProgramStudi)
            .delete('/:id_prodi', this.deleteProgramStudi)
        );
    }
}

class MahasiswaRoutes {
    private mahasiswaController: MahasiswaController;
    constructor(private app: Elysia) {
        const mahasiswaService = new MahasiswaService(db)
        const userService = new UserService(db)
        const hakAksesService = new HakAksesService(db)
        this.mahasiswaController = new MahasiswaController(mahasiswaService, userService, hakAksesService)
    }

    private getMahasiswaByuuid = ({ user, set }: { user: { uuid: string }, set: any }) => this.mahasiswaController.getMahasiswaByuuid(user.uuid, set)
    private createMahasiswa = ({ body, set }) => this.mahasiswaController.daftarMahasiswa(body as { emailSso: string, nama:string, nim: string, departemen: string, jenjang: string, prodi: string, tahunMasuk: string, alamat: string, no_hp:string, tanggal_lahir: Date,tempat_lahir: string }, set)
    private updateMahasiswaProfile = ({user, body, set}) => this.mahasiswaController.updateProfileMahasiswa(user.uuid, body as {nim: string, nama:string, departemen: string, jenjang: string, prodi: string, tahunMasuk: string, alamat: string, no_hp:string, tanggal_lahir: Date, tempat_lahir: string }, set)
    private adminGetAll = ({ set }: { set: any }) => this.mahasiswaController.getAllAdmin(set)
    private adminDeleteMahasiswa = ({ params: { uuid }, set }: { params: any, set: any }) => this.mahasiswaController.deleteMahasiswaAdmin(uuid, set)
    private adminUpdateMahasiswa = ({ params: { uuid }, body, set }: { params: any, body: any, set: any }) => this.mahasiswaController.updateMahasiswaAdmin(uuid, body, set)

    public initializeRoutes() {
        this.app.group('/mahasiswa', (app) => app
            .post('/', this.createMahasiswa)
            .derive(async ({ authorize }) => {
                const user = await authorize();
                return { user };
            })
            .get('/', this.getMahasiswaByuuid)
            .patch('/update-profile', this.updateMahasiswaProfile)
            // admin routes
            .guard({ beforeHandle: ({ requireRole }) => requireRole(['superadmin', 'admin departemen']) })
            .get('/admin/all', this.adminGetAll)
            .delete('/admin/:uuid', this.adminDeleteMahasiswa)
            .patch('/admin/:uuid', this.adminUpdateMahasiswa)
        );
    }

}

class RouterUser {
    private app: Elysia;
    constructor() {
        this.app = new Elysia({ prefix: '/v1' })
            .use(jwtPlugin)
            .derive(({ jwt, cookie }) => ({
                authorize: async () => {
                    const token = cookie.auth.value
                    if (!token) {
                        throw new Error('Missing auth token')
                    }

                    try {
                        const decoded = await jwt.verify(token)
                        if (!decoded) throw new Error('Invalid token')
                        return decoded
                    } catch (error) {
                        throw new Error('Invalid token')
                    }
                }
            }))
            .derive(({ authorize }) => ({
                requireRole: async (allowedRoles: string[]) => {
                    try {
                        const user = await authorize();
                        const hasAllowedRole = user.role.some(role => allowedRoles.includes(role));

                        // Check if the user's role is in the allowedRoles array
                        if (!hasAllowedRole) {
                            // set.status = 403; // Set status to Forbidden
                            return { error: 'Forbidden: Insufficient permissions' };
                        }
                    } catch (error) {
                        // set.status = 401; // Set status to Unauthorized
                        console.log(error)
                        return { error: 'Unauthorized' };
                    }

                }
            }))
        this.initializeRoutes();
    }
    public getApp() {
        return this.app;
    }
    private initializeRoutes() {
        new MahasiswaRoutes(this.app).initializeRoutes();
        new PegawaiRoutes(this.app).initializeRoutes();
        new DepartemenRoutes(this.app).initializeRoutes();
        new ProgramStudiRoutes(this.app).initializeRoutes();
    }
}

export const routerUser = new RouterUser().getApp();