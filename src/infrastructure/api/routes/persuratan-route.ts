// @ts-nocheck
import { Elysia } from "elysia";

import { Status } from "@prisma/client";
import {
  getRoleByIdC,
  getAllRolesC,
} from "../../../domain/persuratan/controllers/role-controller";
import { MasterSuratController } from "../../../domain/persuratan/controllers/master-surat-controller";
import { MasterSuratService } from "../../../domain/persuratan/services/master-surat-service";
import db from "../../database/db";
import { KomentarController } from "../../../domain/persuratan/controllers/komentar-controller";
import { KomentarService } from "../../../domain/persuratan/services/komentar-service";
import { ProgressController } from "../../../domain/persuratan/controllers/progress-controller";
import { ProgressService } from "../../../domain/persuratan/services/progress-service";
import { PengajuanController } from "../../../domain/persuratan/controllers/pengajuan-surat-controller";
import { PengajuanService } from "../../../domain/persuratan/services/pengajuan-surat-service";
import { jwt } from "@elysiajs/jwt";
import { jwtPlugin } from "../../../utils/jwt";
import { MahasiswaService } from "../../../domain/persuratan/services/mahasiswa-service";
import { PetugasService } from "../../../domain/persuratan/services/petugas-service";
import { PetugasController } from "../../../domain/persuratan/controllers/petugas-controller";
import { DisposisiController } from "../../../domain/persuratan/controllers/disposisi-controller";
import { DisposisiService } from "../../../domain/persuratan/services/disposisi-service";
import { SuratKeluarController } from "../../../domain/persuratan/controllers/surat-keluar-controller";
import { SuratKeluarService } from "../../../domain/persuratan/services/surat-keluar-service";
import { GCSUploadService } from "../../../domain/persuratan/services/s3-client-service";
import { LampiranService } from "../../../domain/persuratan/services/lampiran-service";
import { LampiranController } from "../../../domain/persuratan/controllers/lampiran-controller";
import { MahasiswaController } from "../../../domain/persuratan/controllers/mahasiswa-controller";
import { ArsipSuratController } from "../../../domain/persuratan/controllers/arsip-surat-controller";
import { ArsipSuratService } from "../../../domain/persuratan/services/arsip-surat-service";
import { DocumentController } from "../../../domain/persuratan/controllers/document-controller";
import { DocumentService } from "../../../domain/persuratan/services/document-service";
import { SignatureController } from "../../../domain/persuratan/controllers/signature-controller";
import { t } from "elysia";
import { MappingController } from "../../../domain/persuratan/controllers/mapping-controller";
import { PembimbingMappingService } from "../../../domain/persuratan/services/pembimbing-mapping-service";
import { MinioService } from "../../../domain/persuratan/services/minio-service";

class MasterSuratRoutes {
  private masterSuratController!: MasterSuratController;
  constructor(private app: Elysia) {}

  public initializeRoutes() {
    const masterSuratService = new MasterSuratService(db);

    this.masterSuratController = new MasterSuratController(masterSuratService);

    this.app.group("/master-surat", (app) =>
      app
        .guard({
          beforeHandle: ({ requireRole }) =>
            requireRole(["dekan", "pemohon", "supervisor_akademik"]),
        })
        .get("/:id", this.getMasterSurat)
        .get("/", this.getAllMasterSurat)
        .get("/:id/template", this.getTemplate)
        .post("/", this.createMasterSurat)
        .patch("/:id", this.updateSurat)
        .delete("/:id", this.deleteMasterSurat),
    );
  }

  private getMasterSurat = ({ params: { id }, set }) =>
    this.masterSuratController.getMasterSurat(id, set);
  private getAllMasterSurat = ({ set }) =>
    this.masterSuratController.getAllMasterSurat(set);
  private getTemplate = ({ params: { id }, set }) =>
    this.masterSuratController.getTemplate(id, set);
  private createMasterSurat = ({ request, set }) =>
    this.masterSuratController.createMasterSurat(request, set);
  private updateSurat = ({ params: { id }, body, set }) =>
    this.masterSuratController.updateSurat(
      id,
      body as { namaSurat: string },
      set,
    );
  private deleteMasterSurat = ({ params: { id }, set }) =>
    this.masterSuratController.deleteMasterSurat(id, set);
}

class PengajuanRoutes {
  private komentarController: KomentarController;
  private progressController: ProgressController;
  private pengajuanController: PengajuanController;
  private disposisiController: DisposisiController;
  private suratKeluarController: SuratKeluarController;
  private lampiranController: LampiranController;
  private documentController: DocumentController;
  private mappingController: MappingController;

  constructor(private app: Elysia) {
    const komentarService = new KomentarService(db);
    const progressService = new ProgressService(db);
    const pengajuanService = new PengajuanService(db);
    const disposisiService = new DisposisiService(db);
    const suratKeluarService = new SuratKeluarService(db);
    // const s3Service = new GCSUploadService();
    const minioService = new MinioService();
    const lampiranService = new LampiranService(db);
    const petugasService = new PetugasService(db);
    const mahasiswaService = new MahasiswaService(db);
    const documentService = new DocumentService();
    const pembimbingMappingService = new PembimbingMappingService(db);

    this.komentarController = new KomentarController(komentarService);
    this.progressController = new ProgressController(progressService);
    this.pengajuanController = new PengajuanController(
      pengajuanService,
      progressService,
      mahasiswaService,
      // s3Service,
      minioService,
      lampiranService,
      petugasService,
      disposisiService,
      pembimbingMappingService,
      suratKeluarService,
    );
    this.disposisiController = new DisposisiController(
      disposisiService,
      petugasService,
      pengajuanService,
      progressService,
    );
    this.suratKeluarController = new SuratKeluarController(
      suratKeluarService,
      progressService,
      mahasiswaService,
      disposisiService,
      pengajuanService,
      lampiranService,
      documentService,
      // s3Service
      minioService,
    );
    this.lampiranController = new LampiranController(
      lampiranService,
      progressService,
      pengajuanService,
    );
    this.documentController = new DocumentController(documentService);
    this.mappingController = new MappingController(pembimbingMappingService);
  }

  public initializeRoutes() {
    this.app.group("/pengajuan", (app) =>
      app
        .guard({
          beforeHandle: ({ requireRole }) =>
            requireRole([
              "pemohon",
              "petugas akademik",
              "dekan",
              "supervisor akademik",
              "supervisor sumberdaya",
              "wakil dekan 1",
              "petugas tu",
              "upa",
              "dosen pembimbing",
              "dosen koordinator",
              "ketua prodi",
              "manajer tu",
              "ketua departemen",
              "admin departemen",
              "superadmin",
            ]),
        })
        .derive(async ({ authorize }) => {
          const user = await authorize();
          return { user };
        })
        .post(
          "/lampiran/upload",
          (
            { body, set }, // tested
          ) => this.pengajuanController.uploadLampiran(body, set),
          {
            body: t.Object({
              file: t.File({ format: "*" }),
            }),
          },
        )
        .patch("/ttd/upload/:uuid", ({ params: { uuid }, body, set }) =>
          this.pengajuanController.uploadTtdPegawai(
            String(uuid),
            body as { file: File },
            set,
          ),
        )
        .get("/:pengajuanId", ({ params: { pengajuanId }, set }) =>
          this.pengajuanController.getPengajuanSuratByPengajuanId(
            parseInt(pengajuanId),
            set,
          ),
        )
        .get("/tracking/:pengajuanId", ({ params: { pengajuanId }, set }) =>
          this.pengajuanController.getPengajuanSuratByPengajuanIdHash(
            String(pengajuanId),
            set,
          ),
        )
        .get("/", ({ query, set }) =>
          this.pengajuanController.getAllPengajuanSurat(query, set),
        )
        .post("/byuuid", ({ user, body, query, set }) =>
          this.pengajuanController.getAllPengajuanSuratByUUIDVerificator(
            user.uuid,
            body as { role: number },
            query,
            set,
          ),
        )
        .get("/pemohon/:nim", ({ params: { nim }, query, set }) =>
          this.pengajuanController.getAllPengajuanSuratByPemohonId(
            nim,
            query,
            set,
          ),
        )
        .post("/role", ({ body, query, set }) =>
          this.pengajuanController.getAllPengajuanSuratByRole(
            body as { role: number },
            query,
            set,
          ),
        )
        .post("/history/role", ({ user, body, query, set }) =>
          this.pengajuanController.getAllHistorySuratByRole(
            user.uuid,
            body as { role: number },
            query,
            set,
          ),
        )
        .post("/verify-batch", ({ body, set }) =>
          this.pengajuanController.verifyBatch(
            body as {
              role: number;
              uuidTujuan: string[];
              idPengajuan: number[];
              keterangan?: string;
            },
            set,
          ),
        )
        .post("/", ({ user, body, set, authorize }) =>
          this.pengajuanController.createPengajuanSurat(
            user.uuid,
            body as {
              tipe_suratId: string;
              information: string;
              daftarLampiran: string;
            },
            set,
          ),
        )
        .patch(
          "/:pengajuanId",
          ({ user, params: { pengajuanId }, body, set }) =>
            this.pengajuanController.updatePengajuanSurat(
              user.uuid,
              parseInt(pengajuanId),
              body as {
                tipe_suratId: string;
                information: string;
                daftarLampiran: string;
              },
              set,
            ),
        )
        .patch(
          "/:pengajuanId/changeStatus",
          ({ params: { pengajuanId }, body, set }) =>
            this.pengajuanController.changeStatusPengajuanSurat(
              parseInt(pengajuanId),
              body as {
                status: Status;
                role: number;
                keterangan?: string;
                roleTujuan?: number;
                nip?: string;
              },
              set,
            ),
        )
        .patch(
          "/:pengajuanId/giveNoSurat",
          ({ params: { pengajuanId }, body, set }) =>
            this.pengajuanController.giveNomorSurat(
              parseInt(pengajuanId),
              body as { nomorSurat: string },
              set,
            ),
        )
        .patch(
          "/:pengajuanId/changeInformation",
          ({ params: { pengajuanId }, body, set }) =>
            this.pengajuanController.changeInformation(
              parseInt(pengajuanId),
              body,
              set,
            ),
        )
        .patch(
          "/:pengajuanId/changeStateSurat",
          ({ params: { pengajuanId }, body, set }) =>
            this.pengajuanController.changeStateSurat(
              parseInt(pengajuanId),
              body as {
                state_surat: string;
              },
              set,
            ),
        )
        .patch(
          "/:pengajuanId/approvePengajuan",
          ({ params: { pengajuanId }, body, set }) =>
            this.pengajuanController.approvePengajuan(
              parseInt(pengajuanId),
              body as {
                tipe_surat: string;
              },
              set,
            ),
        )
        .get("/:pengajuanId/komentar", ({ params: { pengajuanId }, set }) =>
          this.komentarController.getAllCommentByPengajuanId(
            parseInt(pengajuanId),
            set,
          ),
        )
        .post(
          "/:pengajuanId/komentar",
          ({ params: { pengajuanId }, body, set }) =>
            this.komentarController.createComment(
              parseInt(pengajuanId),
              body as { komentator: string; komentar: string; type: string },
              set,
            ),
        )
        .get("/:pengajuanId/progress", ({ params: { pengajuanId }, set }) =>
          this.progressController.getAllProgresstByPengajuanId(
            parseInt(pengajuanId),
            set,
          ),
        )
        .post(
          "/:pengajuanId/progress",
          ({ params: { pengajuanId }, body, set }) =>
            this.progressController.createProgress(
              parseInt(pengajuanId),
              body as { role: number; status: Status },
              set,
            ),
        )
        .get("/dasbor/:roleId", ({ user, params: { roleId }, set }) =>
          this.pengajuanController.getDashboardInformation(
            user.uuid,
            parseInt(roleId),
            set,
          ),
        )
        .get("/dasbor/surat-keluar/:roleId", ({ params: { roleId }, set }) =>
          this.suratKeluarController.getDashboardInformation(
            parseInt(roleId),
            set,
          ),
        )
        .post(
          "/:pengajuanId/disposisi",
          ({ params: { pengajuanId }, body, set }) =>
            this.disposisiController.createDisposisi(
              parseInt(pengajuanId),
              body as { uuids: string[]; keterangan: string },
              set,
            ),
        )
        // mapping pembimbing TA
        .get(
          "/mapping/:uuid_mahasiswa",
          ({ params: { uuid_mahasiswa }, set }) =>
            this.mappingController.getByMahasiswaUuid(uuid_mahasiswa, set),
        )
        .get("/mapping/dasbor/prodi", ({ user, set }) =>
          this.mappingController.getDashboardByKoordinator(user.uuid, set),
        )
        .get("/mapping/template", ({ set }) =>
          this.mappingController.downloadTemplate(set),
        )
        .get("/mapping/export", ({ user, set }) =>
          this.mappingController.exportByProdi(user.uuid, set),
        )
        .post(
          "/mapping/import",
          ({ user, body, set }) =>
            this.mappingController.importFromExcel(
              user.uuid,
              body as { file: File },
              set,
            ),
          {
            body: t.Object({
              file: t.File({ format: "*" }),
            }),
          },
        )
        .post("/mapping", ({ body, set }) =>
          this.mappingController.upsert(
            body as {
              uuid_mahasiswa: string;
              pembimbing1_uuid: string;
              pembimbing2_uuid?: string | null;
            },
            set,
          ),
        )
        .put(
          "/mapping/:uuid_mahasiswa",
          ({ params: { uuid_mahasiswa }, body, user, set }) =>
            this.mappingController.update(
              uuid_mahasiswa,
              body as {
                pembimbing1_uuid: string;
                pembimbing2_uuid?: string | null;
              },
              set,
              user?.uuid,
            ),
        )
        .delete(
          "/mapping/:uuid_mahasiswa",
          ({ params: { uuid_mahasiswa }, set }) =>
            this.mappingController.delete(uuid_mahasiswa, set),
        )
        .get("/disposisi/nip/:nip", ({ params: { nip }, set }) =>
          this.disposisiController.getDisposisiByPegawaiNIP(nip, set),
        )
        .get("/:pengajuanId/disposisi", ({ params: { suratId }, set }) =>
          this.disposisiController.getDisposisiBySuratMahasiswa(suratId, set),
        )
        .get("/disposisi/:id", ({ params: { id }, set }) =>
          this.disposisiController.getDisposisiByIdDisposisi(parseInt(id), set),
        )
        .get("/surat-keluar", ({ query, set }) =>
          this.suratKeluarController.getAllSuratKeluar(query, set),
        )
        .post("/surat-keluar", ({ body, set }) =>
          this.suratKeluarController.createSuratKeluar(body, set),
        )
        .post("/surat-keluar/role", ({ body, query, set }) =>
          this.suratKeluarController.getAllSuratKeluarByRole(
            body as { role: number },
            query,
            set,
          ),
        )
        .post("/surat-keluar/history/role", ({ body, query, set }) =>
          this.suratKeluarController.getAllHistorySuratByRole(
            body as { role: number },
            query,
            set,
          ),
        )
        .get("/surat-keluar/:id", ({ params: { id }, set }) =>
          this.suratKeluarController.getSuratKeluarByid(parseInt(id), set),
        )
        .patch(
          "/surat-keluar/:id/changeStatus",
          ({ params: { id }, body, set }) =>
            this.suratKeluarController.changeStatusPengajuanSurat(
              parseInt(id),
              body as {
                status: Status;
                role: number;
                keterangan?: string;
                roleTujuan?: number;
                listLampiran?: string;
                isDocx?: boolean;
              },
              set,
            ),
        )
        .patch(
          "/surat-keluar/:id/giveNoSurat",
          ({ params: { id }, body, set }) =>
            this.suratKeluarController.giveNomorSurat(
              parseInt(id),
              body as {
                nomorSurat: string;
                keterangan?: string;
                isDocx?: boolean;
              },
              set,
            ),
        )
        .patch(
          "/surat-keluar/:id/change-isi-surat",
          ({ params: { id }, body, set }) =>
            this.suratKeluarController.changeIsiSuratKeluar(
              parseInt(id),
              body as any,
              set,
            ),
        )
        .delete("/surat-keluar/:id", ({ params: { id }, set }) =>
          this.suratKeluarController.deleteSuratKeluar(parseInt(id), set),
        )
        .post("/surat-masuk/:id/lampiran", ({ params: { id }, body, set }) =>
          this.lampiranController.createLampiranSuratMasuk(
            parseInt(id),
            body as { link_lampiran: string },
            set,
          ),
        )
        .get("/dashbor/jumlah-surat", ({ set }) =>
          this.suratKeluarController.getAllCountSuratMasukSuratKeluar(set),
        )
        .get(
          "/surat-keluar/:id/extract-docx",
          this.suratKeluarController.extractDocxData.bind(
            this.suratKeluarController,
          ),
        )
        .patch("/:pengajuanId/override", this.overrideApproval),
    );
    this.app.group(
      "/document",
      (app) =>
        app
          .post("/convert-to-pdf", ({ request, set }) =>
            this.documentController.convertToPdf(request, set),
          )
          .post("/add-digital-signature", ({ request, set }) =>
            this.documentController.addDigitalSignature(request, set),
          ),
      // .post('/upload-processed', this.uploadProcessedDocument)
      // .get('/download/:fileId', this.downloadFile)
    );
  }

  private overrideApproval = ({ user, params: { pengajuanId }, body, set }) =>
    (this.pengajuanController as any).overrideApproval(
      user,
      parseInt(pengajuanId),
      body as {
        targetRole: number;
        action: "APPROVE" | "REJECT";
        reason: string;
      },
      set,
    );

  private getDashboardInformation = ({ user, params: { roleId }, set }) => {
    console.log("User UUID:", user.uuid);
    console.log("Role ID (string):", roleId);
    console.log("Role ID (number):", parseInt(roleId));
    console.log("Set function:", set);

    return this.this.pengajuanController.getDashboardInformation(
      user.uuid,
      parseInt(roleId),
      set,
    );
  };

  //end api from teja
}

class RoleRoutes {
  private mahasiswaController: MahasiswaController;
  private petugasController: PetugasController;
  constructor(private app: Elysia) {
    const petugasService = new PetugasService(db);
    const mahasiswaService = new MahasiswaService(db);

    this.petugasController = new PetugasController(petugasService);
    this.mahasiswaController = new MahasiswaController(mahasiswaService);
  }

  public initializeRoutes() {
    this.app.group("/role", (app) =>
      app
        .derive(async ({ authorize }) => {
          const user = await authorize();
          return { user };
        })
        .get("/:idRole/getRoleById", this.getRoleById)
        .get("/all", this.getAllRoles)
        .get("/petugas", this.getPegawaiByuuid)
        .get("/pegawai/:roleId", this.getPetugasByRole)
        .get("/mahasiswa", this.getMahasiswaByuuid),
    );
  }

  private getRoleById = ({ params: { idRole }, set }) =>
    getRoleByIdC(parseInt(idRole), set);
  private getAllRoles = ({ set }) => getAllRolesC(set);
  private getMahasiswaByuuid = ({ user, set }) =>
    this.mahasiswaController.getMahasiswaByuuid(user.uuid, set);
  private getPegawaiByuuid = ({ user, set }) =>
    this.petugasController.getPegawaiByuuid(user.uuid, set);
  private getPetugasByRole = ({ params: { roleId }, set }) =>
    this.petugasController.getPetugasByRole(parseInt(roleId), set);
}

// Read-only Monitoring routes for Pegawai UKT
class MonitoringRoutes {
  private pengajuanController: PengajuanController;

  constructor(private app: Elysia) {
    const komentarService = new KomentarService(db);
    const progressService = new ProgressService(db);
    const pengajuanService = new PengajuanService(db);
    const disposisiService = new DisposisiService(db);
    // const s3Service = new GCSUploadService();
    const lampiranService = new LampiranService(db);
    const petugasService = new PetugasService(db);
    const mahasiswaService = new MahasiswaService(db);
    const pembimbingMappingService = new PembimbingMappingService(db);

    this.pengajuanController = new PengajuanController(
      pengajuanService,
      progressService,
      mahasiswaService,
      // s3Service,
      lampiranService,
      petugasService,
      disposisiService,
      pembimbingMappingService,
    );
  }

  public initializeRoutes() {
    this.app.group("/monitoring", (app) =>
      app
        .derive(async ({ authorize }) => {
          const user = await authorize();
          return { user };
        })
        .guard({
          beforeHandle: ({ requireRole }) =>
            requireRole(["pegawai ukt", "superadmin"]),
        })
        .get("/pengajuan", this.getAllMonitoring)
        .get("/pengajuan/:pengajuanId", this.getDetailMonitoring),
    );
  }

  private getAllMonitoring = ({ query, set, user }) => {
    const roles = Array.isArray(user?.role) ? user.role : [];
    const isPegawaiUkt = roles.includes("pegawai ukt");
    const isSuperadmin = roles.includes("superadmin");
    // Paksa filter tipe menjadi sppta untuk pegawai ukt (read-only, khusus SPPTA)
    if (isPegawaiUkt && !isSuperadmin) {
      query = { ...query, tipe: "sppta" };
    }
    return (this.pengajuanController as any).getAllForMonitoring(query, set);
  };

  private getDetailMonitoring = async ({
    params: { pengajuanId },
    set,
    user,
  }) => {
    const id = parseInt(pengajuanId);
    const roles = Array.isArray(user?.role) ? user.role : [];
    const isPegawaiUkt = roles.includes("pegawai ukt");
    const isSuperadmin = roles.includes("superadmin");

    // Jika pegawai ukt, pastikan hanya bisa akses detail SPPTA
    if (isPegawaiUkt && !isSuperadmin) {
      const surat = await db.suratMahasiswa.findUnique({
        where: { id },
        select: { tipe_suratId: true },
      });
      if (!surat) {
        set.status = 404;
        return { status: 404, message: "Surat tidak ditemukan" };
      }
      if ((surat.tipe_suratId || "").toLowerCase() !== "sppta") {
        set.status = 403;
        return {
          status: 403,
          message: "Forbidden: hanya SPPTA yang bisa diakses",
        };
      }
    }

    return this.this.pengajuanController.getPengajuanSuratByPengajuanId(
      id,
      set,
    );
  };
}

// --- RUTE UNTUK ARSIP ---
class ArsipSuratRoutesClass {
  private arsipSuratController: ArsipSuratController;

  constructor(private app: Elysia) {
    const arsipSuratService = new ArsipSuratService(db);
    this.arsipSuratController = new ArsipSuratController(arsipSuratService);
  }

  public initializeRoutes() {
    this.app.group("/arsip-surat", (group) =>
      group
        .guard({
          beforeHandle: ({ requireRole }: { requireRole: any }) =>
            requireRole([
              "superadmin",
              "admin departemen",
              "dekan",
              "wakil dekan 1",
              "manajer tu",
              "petugas akademik",
              "supervisor akademik",
            ]),
        })
        .derive(async ({ authorize }) => {
          // Jika perlu info user
          const user = await authorize();
          return { user };
        })
        .get(
          "/",
          this.handleGetAllArsip, // Langsung referensi ke method
        ),
    );
  }

  // Method untuk memanggil controller
  private handleGetAllArsip = ({ query, set }: { query: any; set: any }) =>
    this.arsipSuratController.handleGetAllArsipSurat({ query, set });
}

// Ganti SignatureRoutes class di persuratan-route.ts
class SignatureRoutes {
  private signatureController: SignatureController;

  constructor(private app: Elysia) {
    this.signatureController = new SignatureController();
  }

  public initializeRoutes() {
    this.app.group("/signatures", (app) =>
      app
        // ✅ Apply same auth pattern seperti routes lain
        .derive(({ authorize }) => ({
          requireRole: async (allowedRoles: string[]) => {
            try {
              const user = await authorize();
              const hasAllowedRole = user.role.some((role: string) =>
                allowedRoles.includes(role),
              );
              if (!hasAllowedRole) {
                throw new Error("Forbidden: Insufficient permissions");
              }
            } catch (error) {
              throw new Error("Unauthorized");
            }
          },
        }))
        .guard({
          beforeHandle: ({ requireRole }) =>
            requireRole([
              "dosen pembimbing",
              "dekan",
              "wakil dekan 1",
              "wakil dekan 2",
              "supervisor akademik",
              "supervisor sumberdaya",
              "manajer tu",
              "petugas akademik",
              "admin departemen",
              "superadmin",
            ]),
        })
        .derive(async ({ authorize }) => {
          const user = await authorize();
          return { user };
        })

        // ✅ NEW: Get available roles for user
        .get("/available-roles", this.getAvailableRoles, {
          detail: {
            summary: "Get Available Roles",
            description:
              "Ambil daftar role yang bisa digunakan untuk signature",
            tags: ["Signatures"],
          },
        })

        // ✅ SIMPLIFIED: Upload signature (only jabatan selection + file)
        .post("/upload", this.uploadSignature, {
          body: t.Object({
            jabatan: t.String({
              minLength: 2,
              maxLength: 50,
              description:
                "Jabatan untuk signature (pilih dari available roles)",
            }),
            signature_file: t.File({
              type: ["image/png", "image/jpeg", "image/jpg"],
              maxSize: "2m",
              description: "File signature dalam format PNG/JPEG (max 2MB)",
            }),
          }),
          detail: {
            summary: "Upload Signature",
            description: "Upload file signature untuk jabatan yang dipilih",
            tags: ["Signatures"],
          },
        })

        // ✅ Get my signatures (with user data)
        .get("/my-signatures", this.getMySignatures, {
          detail: {
            summary: "Get My Signatures",
            description: "Ambil semua signatures milik user yang sedang login",
            tags: ["Signatures"],
          },
        })

        // ✅ Get active signature untuk jabatan
        .get("/active/:jabatan", this.getActiveSignature, {
          detail: {
            summary: "Get Active Signature",
            description:
              "Ambil signature aktif untuk user dan jabatan tertentu",
            tags: ["Signatures"],
          },
        })

        // ✅ Get signature by ID
        .get("/:id", this.getSignatureById, {
          detail: {
            summary: "Get Signature by ID",
            description:
              "Ambil signature berdasarkan ID dengan validasi ownership",
            tags: ["Signatures"],
          },
        })

        // ✅ SIMPLIFIED: Update signature (only status)
        .put("/:id", this.updateSignature, {
          body: t.Object({
            is_active: t.Boolean({
              description: "Status aktif signature",
            }),
          }),
          detail: {
            summary: "Update Signature Status",
            description: "Update status aktif signature",
            tags: ["Signatures"],
          },
        })

        // ✅ Toggle signature status
        .put("/:id/toggle-status", this.toggleSignatureStatus, {
          detail: {
            summary: "Toggle Signature Status",
            description: "Aktifkan atau nonaktifkan signature",
            tags: ["Signatures"],
          },
        })

        // ✅ Delete signature
        .delete("/:id", this.deleteSignature, {
          detail: {
            summary: "Delete Signature",
            description: "Hapus signature (soft delete) dengan validasi usage",
            tags: ["Signatures"],
          },
        })

        // ✅ Admin routes
        .group("/admin", (adminApp) =>
          adminApp
            .guard({
              beforeHandle: ({ requireRole }) =>
                requireRole(["admin departemen", "superadmin", "dekan"]),
            })
            .get("/role/:jabatan", this.getSignaturesByRole, {
              detail: {
                summary: "Get Signatures by Role (Admin)",
                description:
                  "Ambil semua signatures untuk jabatan tertentu (Admin only)",
                tags: ["Signatures", "Admin"],
              },
            })
            .post("/cleanup", this.cleanupSignatures, {
              detail: {
                summary: "Cleanup Signatures (Admin)",
                description:
                  "Cleanup file signatures yang tidak terpakai (Admin only)",
                tags: ["Signatures", "Admin", "Maintenance"],
              },
            }),
        ),
    );
  }

  // ✅ Route handlers
  private getAvailableRoles = ({ user, set }) =>
    this.signatureController.getAvailableRoles({ user, set });

  private uploadSignature = ({ user, body, set }) =>
    this.signatureController.uploadSignature({ user, body, set });

  private getMySignatures = ({ user, set }) =>
    this.signatureController.getMySignatures({ user, set });

  private getActiveSignature = ({ user, params: { jabatan }, set }) =>
    this.signatureController.getActiveSignature({
      user,
      params: { jabatan },
      set,
    });

  private getSignatureById = ({ user, params: { id }, set }) =>
    this.signatureController.getSignatureById({ user, params: { id }, set });

  private updateSignature = ({ user, params: { id }, body, set }) =>
    this.signatureController.updateSignature({
      user,
      params: { id },
      body,
      set,
    });

  private toggleSignatureStatus = ({ user, params: { id }, set }) =>
    this.signatureController.toggleSignatureStatus({
      user,
      params: { id },
      set,
    });

  private deleteSignature = ({ user, params: { id }, set }) =>
    this.signatureController.deleteSignature({ user, params: { id }, set });

  private getSignaturesByRole = ({ user, params: { jabatan }, set }) =>
    this.signatureController.getSignaturesByRole({
      user,
      params: { jabatan },
      set,
    });

  private cleanupSignatures = ({ user, set }) =>
    this.signatureController.cleanupSignatures({ user, set });
}

// @ts-nocheck
class RouterPersuratan {
  private app: Elysia;

  constructor() {
    this.app = new Elysia({ prefix: "/v1" })
      .use(jwtPlugin)
      .derive(({ jwt, cookie }) => ({
        authorize: async () => {
          const token = cookie.auth.value;
          if (!token) {
            throw new Error("Missing auth token");
          }

          try {
            const decoded = await jwt.verify(token);
            if (!decoded) throw new Error("Invalid token");
            return decoded;
          } catch (error) {
            throw new Error("Invalid token");
          }
        },
      }))
      .derive(({ authorize }) => ({
        requireRole: async (allowedRoles: string[]) => {
          try {
            const user = await authorize();
            const hasAllowedRole = user.role.some((role) =>
              allowedRoles.includes(role),
            );

            // Check if the user's role is in the allowedRoles array
            if (!hasAllowedRole) {
              // set.status = 403; // Set status to Forbidden
              return { error: "Forbidden: Insufficient permissions" };
            }
          } catch (error) {
            // set.status = 401; // Set status to Unauthorized
            console.log(error);
            return { error: "Unauthorized" };
          }
        },
      }));
    this.initializeRoutes();
  }

  private initializeRoutes() {
    new MasterSuratRoutes(this.app).initializeRoutes();
    new PengajuanRoutes(this.app).initializeRoutes();
    new RoleRoutes(this.app).initializeRoutes();
    new ArsipSuratRoutesClass(this.app).initializeRoutes();
    new SignatureRoutes(this.app).initializeRoutes();
    new MonitoringRoutes(this.app).initializeRoutes();
  }

  public getApp() {
    return this.app;
  }
}

export const routerPersuratan = new RouterPersuratan().getApp();
