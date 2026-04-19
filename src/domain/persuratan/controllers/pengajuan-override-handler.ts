import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { ProgressService } from "../services/progress-service";
import { PetugasService } from "../services/petugas-service";
import { PembimbingMappingService } from "../services/pembimbing-mapping-service";
import { NotificationHelper } from "./notification-helper";

type OverrideBody = {
  targetRole: number;
  action: "APPROVE" | "REJECT";
  reason: string;
};

// Metadata override yang selalu dikirim ke progressService
type OverrideAuditData = {
  is_override: true;
  override_reason: string;
  override_by_uuid: string;
  override_at: Date;
};

export class PengajuanOverrideHandler {
  constructor(
    private readonly pengajuanService: PengajuanService,
    private readonly progressService: ProgressService,
    private readonly petugasService: PetugasService,
    private readonly mappingService: PembimbingMappingService,
    private readonly notificationHelper: NotificationHelper,
  ) {}

  // Orchestrator — setelah Extract Method, hanya mengatur alur tingkat tinggi
  public async overrideApproval(
    user: any,
    idPengajuan: number,
    body: OverrideBody,
    set: any,
  ) {
    try {
      const surat = await this.pengajuanService.getByIdPengajuan(idPengajuan);

      const guardError = await this.validateOverrideRequest(user, surat, body, set);
      if (guardError) return guardError;

      const logStatus = this.resolveLogStatus(body);
      await this.logOverrideAudit(idPengajuan, body, logStatus, user);

      let dosenApprovedUuid: string | undefined;
      let kaprodiApprovedUuid: string | undefined;

      if (body.action === "APPROVE") {
        const result = await this.handleOverrideApprove(idPengajuan, surat, body, user);
        if (result && "error" in result) return result.error;
        dosenApprovedUuid = result?.dosenApprovedUuid;
        kaprodiApprovedUuid = result?.kaprodiApprovedUuid;
      } else {
        const rejectError = await this.handleOverrideReject(idPengajuan, surat, body, user);
        if (rejectError) return rejectError;
      }

      await this.injectTtdToStateSurat(idPengajuan, surat, body, dosenApprovedUuid, kaprodiApprovedUuid);

      return createResponse(200, "Override berhasil dicatat");
    } catch (err: any) {
      return handleError(err, set);
    }
  }

  // Extract Method: semua guard check sebelum override diproses
  private async validateOverrideRequest(
    user: any,
    surat: any,
    body: OverrideBody,
    set: any,
  ) {
    const roles: number[] = Array.isArray(user?.roleId) ? user.roleId : [];
    const isAdminDepartemen =
      (Array.isArray(user?.role) && user.role.includes("admin departemen")) ||
      roles.includes(24);
    if (!isAdminDepartemen) {
      set.status = 403;
      return createResponse(403, "Forbidden: Khusus Admin Departemen");
    }

    if (!surat) return createResponse(404, "Pengajuan tidak ditemukan");

    const adminPegawai = await this.petugasService.getPetugasByuuid(user.uuid);
    const suratDepartemen = surat?.mahasiswa?.id_departemen ?? null;
    const suratDepartemenFromProdi = (surat?.mahasiswa as any)?.prodi?.id_departemen ?? null;
    const sameDept =
      adminPegawai?.id_departemen &&
      (adminPegawai.id_departemen === suratDepartemen ||
        adminPegawai.id_departemen === suratDepartemenFromProdi);
    if (!sameDept) {
      set.status = 403;
      return createResponse(403, "Forbidden: Beda departemen");
    }

    const allowedTargetRoles = [21, 22, 23, 11, 25];
    if (!allowedTargetRoles.includes(body.targetRole)) {
      set.status = 400;
      return createResponse(400, "Target role tidak didukung untuk override");
    }

    if (surat.status === Status.DISETUJUI || surat.status === Status.DITOLAK) {
      return createResponse(409, "Surat sudah pada status final");
    }

    return null; // lolos semua guard
  }

  // Extract Method: tentukan status log berdasarkan action + targetRole
  private resolveLogStatus(body: OverrideBody): Status {
    if (body.action === "REJECT") return Status.DITOLAK;
    if (body.targetRole === 21) return Status.DISETUJUI_DOSEN_PEMBIMBING;
    if (body.targetRole === 23) return Status.DISETUJUI_KAPRODI;
    return Status.DISETUJUI;
  }

  // Extract Method: catat progress audit override
  private async logOverrideAudit(
    idPengajuan: number,
    body: OverrideBody,
    logStatus: Status,
    user: any,
  ) {
    await this.progressService.create({
      idPengajuan,
      role: body.targetRole,
      status: logStatus,
      keterangan: body.reason,
      original_role: body.targetRole,
      ...this.buildOverrideAuditData(user, body.reason),
    });
  }

  // Extract Method: bangun metadata override yang berulang di banyak progressService.create()
  private buildOverrideAuditData(user: any, reason: string): OverrideAuditData {
    return {
      is_override: true,
      override_reason: reason,
      override_by_uuid: user.uuid,
      override_at: new Date(),
    };
  }

  // Extract Method: koordinasi seluruh branch APPROVE
  private async handleOverrideApprove(
    idPengajuan: number,
    surat: any,
    body: OverrideBody,
    user: any,
  ): Promise<{ dosenApprovedUuid?: string; kaprodiApprovedUuid?: string; error?: any } | undefined> {
    if (body.targetRole === 23 || body.targetRole === 25) {
      const kaprodiApprovedUuid = await this.handleApproveKaprodiOrKadep(idPengajuan, surat);
      return { kaprodiApprovedUuid };
    }

    if (body.targetRole === 21) {
      return await this.handleApproveDospem(idPengajuan, surat, body, user);
    }

    if (body.targetRole === 22) {
      const error = await this.handleApproveKoordinator(idPengajuan, surat);
      if (error) return { error };
    }

    if (body.targetRole === 11) {
      const error = await this.handleApproveSekretarisKadep(idPengajuan, user);
      if (error) return { error };
    }

    return undefined;
  }

  // Extract Method: approve sebagai Kaprodi (23) atau Kadep (25) → selesaikan surat
  private async handleApproveKaprodiOrKadep(
    idPengajuan: number,
    surat: any,
  ): Promise<string | undefined> {
    await this.pengajuanService.changeStatusById(idPengajuan, Status.DISETUJUI);
    await this.progressService.create({ idPengajuan, role: 1, status: Status.DISETUJUI });
    try {
      return await this.getKaprodiUuid(surat);
    } catch {
      return undefined;
    }
  }

  // Extract Method: approve sebagai Dosen Pembimbing (21) → tentukan step berikutnya
  private async handleApproveDospem(
    idPengajuan: number,
    surat: any,
    body: OverrideBody,
    user: any,
  ): Promise<{ dosenApprovedUuid?: string; kaprodiApprovedUuid?: string }> {
    if (surat?.tipe_suratId !== "sppta") return {};

    const mapping = await this.mappingService.getByMahasiswaUuid(surat.uuid_mahasiswa);

    if (mapping) {
      return await this.handleDospemWithMapping(idPengajuan, surat, mapping, body, user);
    }

    // Fallback: mapping tidak ditemukan → langsung ke Kaprodi
    const kaprodiApprovedUuid = await this.handleDospemFallback(idPengajuan, surat, body, user);
    return { kaprodiApprovedUuid };
  }

  // Extract Method: alur dospem dengan mapping pembimbing tersedia
  private async handleDospemWithMapping(
    idPengajuan: number,
    surat: any,
    mapping: any,
    body: OverrideBody,
    user: any,
  ): Promise<{ dosenApprovedUuid?: string; kaprodiApprovedUuid?: string }> {
    const waitingStatuses = [
      Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
      Status.PERLU_DIREVISI_DOSEN_PEMBIMBING,
    ];
    const latestPending = (surat.progresses || []).find(
      (p: any) => waitingStatuses.includes(p.status),
    );
    const currentDospemUuid = latestPending?.uuidTujuan;
    const pembimbing1 = mapping.pembimbing1_uuid || null;
    const pembimbing2 = mapping.pembimbing2_uuid || null;
    const auditData = this.buildOverrideAuditData(user, body.reason);

    // Kasus 1: sedang di pembimbing 2 → selesaikan, forward ke Kaprodi
    if (pembimbing2 && currentDospemUuid && currentDospemUuid === pembimbing2) {
      await this.progressService.closeLatestWaiting({
        idPengajuan, roleId: 21, uuidTujuan: pembimbing2, waitingStatuses,
        newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING, ...auditData,
      });
      await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
      const kaprodiApprovedUuid = await this.getKaprodiUuid(surat);
      await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiApprovedUuid });
      return { dosenApprovedUuid: pembimbing2, kaprodiApprovedUuid };
    }

    // Kasus 2: sedang di pembimbing 1, ada pembimbing 2 → forward ke pembimbing 2
    if (pembimbing2 && (!currentDospemUuid || currentDospemUuid === pembimbing1)) {
      let dosenApprovedUuid: string | undefined;
      if (pembimbing1) {
        dosenApprovedUuid = pembimbing1;
        await this.progressService.closeLatestWaiting({
          idPengajuan, roleId: 21, uuidTujuan: pembimbing1, waitingStatuses,
          newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING, ...auditData,
        });
      }
      await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING);
      await this.progressService.create({ idPengajuan, role: 21, status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, uuidTujuan: pembimbing2 });
      return { dosenApprovedUuid };
    }

    // Kasus 3: tidak ada pembimbing 2 → selesaikan pembimbing 1, forward ke Kaprodi
    let dosenApprovedUuid: string | undefined;
    if (pembimbing1 && currentDospemUuid === pembimbing1) {
      dosenApprovedUuid = pembimbing1;
      await this.progressService.closeLatestWaiting({
        idPengajuan, roleId: 21, uuidTujuan: pembimbing1, waitingStatuses,
        newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING, ...auditData,
      });
    }
    await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
    const kaprodiApprovedUuid = await this.getKaprodiUuid(surat);
    await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiApprovedUuid });
    return { dosenApprovedUuid, kaprodiApprovedUuid };
  }

  // Extract Method: fallback ketika mapping pembimbing tidak ditemukan → langsung ke Kaprodi
  private async handleDospemFallback(
    idPengajuan: number,
    surat: any,
    body: OverrideBody,
    user: any,
  ): Promise<string | undefined> {
    const auditData = this.buildOverrideAuditData(user, body.reason);
    try {
      const existingDospemUuid = (surat as any)?.progresses
        ?.find((p: any) => p.roleId === 21)?.uuidTujuan || "";
      await this.progressService.closeLatestWaiting({
        idPengajuan, roleId: 21, uuidTujuan: existingDospemUuid,
        waitingStatuses: [Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, Status.PERLU_DIREVISI_DOSEN_PEMBIMBING],
        newStatus: Status.DISETUJUI_DOSEN_PEMBIMBING, ...auditData,
      });
    } catch {}
    await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
    const kaprodiApprovedUuid = await this.getKaprodiUuid(surat);
    await this.progressService.create({ idPengajuan, role: 23, status: Status.MENUNGGU_VERIFIKASI_KAPRODI, uuidTujuan: kaprodiApprovedUuid });
    return kaprodiApprovedUuid;
  }

  // Extract Method: approve sebagai Koordinator (22)
  private async handleApproveKoordinator(idPengajuan: number, surat: any) {
    if (surat.tipe_suratId === "sppta") {
      const mapping = await this.mappingService.getByMahasiswaUuid(surat.uuid_mahasiswa);
      if (!mapping?.pembimbing1_uuid) {
        return createResponse(400, "Mapping pembimbing belum ditentukan");
      }
      await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING);
      await this.progressService.create({ idPengajuan, role: 21, status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, uuidTujuan: mapping.pembimbing1_uuid });
    } else {
      await this.pengajuanService.changeStatusById(idPengajuan, Status.DISETUJUI);
      await this.progressService.create({ idPengajuan, role: 1, status: Status.DISETUJUI });
    }
    return null;
  }

  // Extract Method: approve sebagai Sekretaris Kadep (11) → forward ke Kadep
  private async handleApproveSekretarisKadep(idPengajuan: number, user: any) {
    const adminPegawai = await this.petugasService.getPetugasByuuid(user.uuid);
    const departemenId = adminPegawai?.id_departemen ? String(adminPegawai.id_departemen) : undefined;
    if (!departemenId) return createResponse(400, "Departemen Admin tidak ditemukan");
    const kadep = await this.petugasService.getPetugasByDepartemenAndRole(departemenId, 25);
    const kadepUuid = (kadep as any)?.uuid;
    await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KADEP);
    await this.progressService.create({ idPengajuan, role: 25, status: Status.MENUNGGU_VERIFIKASI_KADEP, uuidTujuan: kadepUuid });
    return null;
  }

  // Extract Method: seluruh branch REJECT
  private async handleOverrideReject(
    idPengajuan: number,
    surat: any,
    body: OverrideBody,
    user: any,
  ) {
    const reason = (body.reason || "").trim();
    if (!reason || reason.length < 3) {
      return createResponse(400, "Alasan penolakan override wajib diisi");
    }

    const waitingStatusesMap: Record<number, Status[]> = {
      21: [Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING, Status.PERLU_DIREVISI_DOSEN_PEMBIMBING],
      22: [Status.MENUNGGU_VERIFIKASI_DOSEN_KOORDINATOR, Status.PERLU_DIREVISI_DOSEN_KOORDINATOR],
      23: [Status.MENUNGGU_VERIFIKASI_KAPRODI, Status.PERLU_DIREVISI_KAPRODI],
      11: [Status.MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP, Status.PERLU_DIREVISI_SEKRETARIS_KADEP],
      25: [Status.MENUNGGU_VERIFIKASI_KADEP, Status.PERLU_DIREVISI_KADEP],
    };
    const rejectedStatusMap: Record<number, Status> = {
      21: Status.DITOLAK_DOSEN_PEMBIMBING,
      22: Status.DITOLAK_DOSEN_KOORDINATOR,
      23: Status.DITOLAK_KAPRODI,
      11: Status.DITOLAK_SEKRETARIS_KADEP,
      25: Status.DITOLAK_KADEP,
    };

    const rejectedStatus = rejectedStatusMap[body.targetRole] ?? Status.DITOLAK;
    const auditData = this.buildOverrideAuditData(user, reason);

    try {
      const waitingStatuses = waitingStatusesMap[body.targetRole] || [];
      const latestPending = (surat as any)?.progresses?.find(
        (p: any) => waitingStatuses.includes(p.status) && p.roleId === body.targetRole,
      );
      const uuidTujuan = latestPending?.uuidTujuan || "";
      if (waitingStatuses.length && uuidTujuan) {
        await this.progressService.closeLatestWaiting({
          idPengajuan, roleId: body.targetRole, uuidTujuan, waitingStatuses,
          newStatus: rejectedStatus, keterangan: reason, ...auditData,
        });
      }
    } catch {}

    await this.progressService.create({
      idPengajuan, role: body.targetRole, status: rejectedStatus,
      keterangan: reason, original_role: body.targetRole, ...auditData,
    });
    await this.pengajuanService.changeStatusById(idPengajuan, Status.DITOLAK, reason);

    const namaPemohon = surat?.mahasiswa?.user?.name || "Pemohon";
    this.notificationHelper.notifyMahasiswa(
      surat.uuid_mahasiswa,
      {
        subject: `Status surat anda: DITOLAK (${surat.tipe_suratId})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${surat.tipe_suratId}) dengan ID ${idPengajuan} DITOLAK oleh Admin Departemen melalui override. Alasan: ${reason || "-"}.`,
      },
      idPengajuan,
    ).catch(() => {});

    return null;
  }

  // Extract Method: inject tanda tangan ke state_surat untuk PDF SPPTA
  private async injectTtdToStateSurat(
    idPengajuan: number,
    surat: any,
    body: OverrideBody,
    dosenApprovedUuid?: string,
    kaprodiApprovedUuid?: string,
  ) {
    if (body.action !== "APPROVE" || surat?.tipe_suratId !== "sppta") return;

    try {
      const raw = (await this.pengajuanService.getByIdPengajuan(idPengajuan))?.state_surat as any;
      let parsed: any = typeof raw === "string" ? raw : "";
      try { parsed = JSON.parse(parsed); } catch {}
      try { parsed = JSON.parse(parsed); } catch {}
      if (!parsed || typeof parsed !== "object") parsed = {};

      if (body.targetRole === 21 && dosenApprovedUuid) {
        await this.injectDosenTtd(parsed, surat, dosenApprovedUuid);
      }

      if (body.targetRole === 23 || body.targetRole === 25 || kaprodiApprovedUuid) {
        await this.injectKaprodiTtd(parsed, kaprodiApprovedUuid);
      }

      await this.pengajuanService.changeStateSuratById(idPengajuan, JSON.stringify(parsed));
    } catch (err) {
      console.warn("Gagal injeksi TTD ke state_surat saat override:", err);
    }
  }

  // Extract Method: inject TTD dosen pembimbing ke parsed state
  private async injectDosenTtd(parsed: any, surat: any, dosenApprovedUuid: string) {
    const mapping = await this.mappingService.getByMahasiswaUuid(surat.uuid_mahasiswa);
    const pembimbing2 = (mapping as any)?.pembimbing2_uuid || null;
    const sig = await this.getSignatureByUuid(dosenApprovedUuid);
    parsed.dosen = parsed.dosen || {};
    parsed.dosen.pembimbing1 = parsed.dosen.pembimbing1 || {};
    parsed.dosen.pembimbing2 = parsed.dosen.pembimbing2 || {};
    if (pembimbing2 && dosenApprovedUuid === pembimbing2) {
      parsed.dosen.pembimbing2.ttd = sig;
    } else {
      parsed.dosen.pembimbing1.ttd = sig;
    }
  }

  // Extract Method: inject TTD kaprodi ke parsed state
  private async injectKaprodiTtd(parsed: any, kaprodiApprovedUuid?: string) {
    const sigK = await this.getSignatureByUuid(kaprodiApprovedUuid);
    if (!sigK) return;
    parsed.dosen = parsed.dosen || {};
    parsed.dosen.kaprodi = parsed.dosen.kaprodi || {};
    parsed.dosen.kaprodi.ttd = sigK;
  }

  // Extract Method: fetch signature URL dari uuid pegawai (muncul berulang di inject TTD)
  private async getSignatureByUuid(uuid?: string): Promise<string> {
    if (!uuid) return "";
    const pegawai = await this.petugasService.getAllDataPetugasByuuid(uuid);
    return (pegawai as any)?.user?.TandaTangan?.[0]?.signature_url || "";
  }

  // Extract Method: fetch UUID kaprodi dari prodi mahasiswa (muncul 3x di branch dospem)
  private async getKaprodiUuid(surat: any): Promise<string | undefined> {
    const id_prodi = surat.mahasiswa.prodi?.kode_prodi || 0;
    const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
      typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
      23,
    );
    return Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
  }
}
