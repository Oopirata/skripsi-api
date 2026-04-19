import { Status } from "@prisma/client";
import { createResponse, handleError } from "../../../utils/responseHelper";
import { PengajuanService } from "../services/pengajuan-surat-service";
import { ProgressService } from "../services/progress-service";
import { PetugasService } from "../services/petugas-service";
import { PembimbingMappingService } from "../services/pembimbing-mapping-service";
import { MappingRole } from "../../../utils/mappingRoleUtils";
import { ERole } from "../../../utils/enumRole";
import { NotificationHelper } from "./notification-helper";

type ChangeStatusOptions = {
  role: number;
  status: Status;
  keterangan?: string;
  roleTujuan?: number;
  nip?: string;
  uuids?: string[];
};

export class PengajuanStatusHandler {
  constructor(
    private readonly pengajuanService: PengajuanService,
    private readonly progressService: ProgressService,
    private readonly petugasService: PetugasService,
    private readonly mappingService: PembimbingMappingService,
    private readonly notificationHelper: NotificationHelper,
  ) {}

  // Orchestrator — setelah Extract Method, method ini hanya mengatur alur tingkat tinggi
  public async changeStatusPengajuanSurat(
    idPengajuan: number,
    options: ChangeStatusOptions,
    set: any,
  ) {
    try {
      const { pengajuanDetail, tipeSurat, namaPemohon } =
        await this.getPengajuanContext(idPengajuan);

      // Khusus SPPTA: alur pembimbing 1 -> pembimbing 2 (opsional) -> Kaprodi -> Mahasiswa
      if (pengajuanDetail?.tipe_suratId === "sppta" && options.status === Status.DISETUJUI) {
        if (options.role === ERole.DOSEN_PEMBIMBING) {
          return await this.handleSpptaDospem(
            idPengajuan, pengajuanDetail, options, tipeSurat, namaPemohon, set,
          );
        }
        if (options.role === ERole.KETUA_PRODI) {
          return await this.handleSpptaKaprodi(
            idPengajuan, pengajuanDetail, options, tipeSurat, namaPemohon, set,
          );
        }
      }

      const dosenTujuan = await this.resolveDosenTujuan(idPengajuan, options);

      switch (options.status) {
        case Status.DISETUJUI:
          const result = await this.handleDisetujui(
            idPengajuan, options, dosenTujuan, tipeSurat, namaPemohon,
          );
          if (result) return result;
          break;
        case Status.REVISI:
          await this.changeStatusHandleRevisi(
            idPengajuan, options, dosenTujuan, pengajuanDetail, tipeSurat, namaPemohon,
          );
          break;
        case Status.DITOLAK:
          await this.changeStatusHandleDitolak(
            idPengajuan, options, dosenTujuan, pengajuanDetail, tipeSurat, namaPemohon,
          );
          break;
      }

      set.status = 200;
      return createResponse(set.status, "Status telah diubah");
    } catch (err: any) {
      console.log("err pengajuan sppta", err);
      return handleError(err, set);
    }
  }

  // Extract Method: ambil konteks pengajuan (detail, tipe surat, nama pemohon)
  private async getPengajuanContext(idPengajuan: number) {
    const pengajuanDetail = await this.pengajuanService.getByIdPengajuan(idPengajuan);
    const tipeSurat = pengajuanDetail?.tipe_suratId || "";
    const namaPemohon = pengajuanDetail?.mahasiswa?.user?.name || "Pemohon";
    return { pengajuanDetail, tipeSurat, namaPemohon };
  }

  // Extract Method: alur SPPTA saat Dosen Pembimbing menyetujui
  private async handleSpptaDospem(
    idPengajuan: number,
    pengajuanSppta: any,
    options: ChangeStatusOptions,
    tipeSurat: string,
    namaPemohon: string,
    set: any,
  ) {
    const mapping = await this.mappingService.getByMahasiswaUuid(
      pengajuanSppta.uuid_mahasiswa,
    );
    const lastProgressToDospem = pengajuanSppta.progresses.find(
      (p: any) =>
        p.roleId === ERole.DOSEN_PEMBIMBING &&
        p.status === Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
    );
    const currentApproverUuid = lastProgressToDospem?.uuidTujuan;

    await this.progressService.create({
      idPengajuan,
      role: ERole.DOSEN_PEMBIMBING,
      status: Status.DISETUJUI_DOSEN_PEMBIMBING,
      keterangan: options.keterangan,
      uuidTujuan: currentApproverUuid ?? undefined,
    });

    if (mapping?.pembimbing2_uuid) {
      const isPembimbing1 = currentApproverUuid === mapping.pembimbing1_uuid;
      if (isPembimbing1) {
        return await this.forwardToPembimbing2(
          idPengajuan, mapping.pembimbing2_uuid, tipeSurat, namaPemohon, set,
        );
      }
    }

    // Pembimbing 2 selesai, atau tidak ada pembimbing 2 → langsung ke Kaprodi
    await this.forwardToKaprodi(idPengajuan, pengajuanSppta, tipeSurat, namaPemohon);
    set.status = 200;
    return createResponse(200, "Diteruskan ke Kaprodi");
  }

  // Extract Method: teruskan ke Dosen Pembimbing 2
  private async forwardToPembimbing2(
    idPengajuan: number,
    pembimbing2Uuid: string,
    tipeSurat: string,
    namaPemohon: string,
    set: any,
  ) {
    await this.pengajuanService.changeStatusById(
      idPengajuan,
      Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
    );
    await this.progressService.create({
      idPengajuan,
      role: ERole.DOSEN_PEMBIMBING,
      status: Status.MENUNGGU_VERIFIKASI_DOSEN_PEMBIMBING,
      uuidTujuan: pembimbing2Uuid,
    });
    this.notificationHelper.notifyApproverByUuid(
      pembimbing2Uuid,
      {
        subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
        html: `Dengan hormat, terdapat surat dari ${namaPemohon} yang menunggu persetujuan Bapak/Ibu selaku Dosen Pembimbing 2.`,
      },
      idPengajuan,
    ).catch(() => {});
    set.status = 200;
    return createResponse(200, "Diteruskan ke Dosen Pembimbing 2");
  }

  // Extract Method: alur SPPTA saat Kaprodi menyetujui
  private async handleSpptaKaprodi(
    idPengajuan: number,
    pengajuanSppta: any,
    options: ChangeStatusOptions,
    tipeSurat: string,
    namaPemohon: string,
    set: any,
  ) {
    await this.pengajuanService.changeStatusById(idPengajuan, Status.DISETUJUI);
    await this.progressService.create({
      idPengajuan,
      role: ERole.KETUA_PRODI,
      status: Status.DISETUJUI_KAPRODI,
      keterangan: options.keterangan,
    });
    await this.progressService.create({
      idPengajuan,
      role: ERole.PEMOHON,
      status: Status.DISETUJUI,
    });
    this.notificationHelper.notifyMahasiswa(
      pengajuanSppta.uuid_mahasiswa,
      {
        subject: `Status surat anda: DISETUJUI (${tipeSurat})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} telah DISETUJUI.`,
      },
      idPengajuan,
    ).catch(() => {});
    set.status = 200;
    return createResponse(200, "Surat disetujui Kaprodi dan dikembalikan ke Mahasiswa");
  }

  // Extract Method: resolve dosen tujuan dari NIP atau dari departemen mahasiswa
  private async resolveDosenTujuan(idPengajuan: number, options: ChangeStatusOptions) {
    if (options.nip) {
      return this.petugasService.getPetugasByNIP(options.nip);
    }
    const pengajuan = await this.pengajuanService.getByIdPengajuan(idPengajuan);
    if (!pengajuan) return undefined;
    const departemen = pengajuan.mahasiswa.id_departemen || "0";
    return this.petugasService.getPetugasByDepartemenAndRole(
      departemen.toString(),
      options.roleTujuan!,
    );
  }

  // Extract Method: handle case status DISETUJUI (non-SPPTA)
  private async handleDisetujui(
    idPengajuan: number,
    options: ChangeStatusOptions,
    dosenTujuan: any,
    tipeSurat: string,
    namaPemohon: string,
  ) {
    const statusDisetujui = MappingRole.get(options.role)?.onStatusDisetujui;
    if (!statusDisetujui) {
      return createResponse(502, `ERROR | No 'Status Disetujui' for Enum ${ERole[options.role]}`);
    }
    if (!options.roleTujuan) {
      return createResponse(502, "ERROR | No roleTujuan provided");
    }
    const statusMenunggu = MappingRole.get(options.roleTujuan)?.onMenungguVerifikasi;
    if (!statusMenunggu) {
      return createResponse(502, `ERROR | No 'Status Menunggu Verifikasi' for Enum ${ERole[options.roleTujuan]}`);
    }

    await this.pengajuanService.changeStatusById(idPengajuan, statusMenunggu as Status);
    await this.progressService.create({
      idPengajuan,
      role: options.role,
      status: statusDisetujui,
      keterangan: options.keterangan,
      uuidTujuan: dosenTujuan?.uuid,
    });

    await this.createProgressAndNotifyApprovers(
      idPengajuan, options, dosenTujuan, statusMenunggu as Status, tipeSurat, namaPemohon,
    );
  }

  // Extract Method: buat progress + kirim notif ke approver (single atau multiple uuid)
  private async createProgressAndNotifyApprovers(
    idPengajuan: number,
    options: ChangeStatusOptions,
    dosenTujuan: any,
    statusMenunggu: Status,
    tipeSurat: string,
    namaPemohon: string,
  ) {
    const notifContent = {
      subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
      html: `Dengan hormat, terdapat surat dari ${namaPemohon} (ID ${idPengajuan}) menunggu verifikasi Anda.`,
    };

    if (options.uuids) {
      options.uuids.forEach(async (uuid) => {
        await this.progressService.create({
          idPengajuan,
          role: options.roleTujuan!,
          status: statusMenunggu,
          uuidTujuan: uuid,
        });
        this.notificationHelper.notifyApproverByUuid(uuid, notifContent, idPengajuan).catch(() => {});
      });
    } else {
      await this.progressService.create({
        idPengajuan,
        role: options.roleTujuan!,
        status: statusMenunggu,
        uuidTujuan: dosenTujuan?.uuid,
      });
      if (dosenTujuan?.uuid) {
        this.notificationHelper.notifyApproverByUuid(dosenTujuan.uuid, notifContent, idPengajuan).catch(() => {});
      }
    }
  }

  // Extract Method: logika forward ke Kaprodi (fix duplikasi dari sebelumnya)
  private async forwardToKaprodi(
    idPengajuan: number,
    pengajuanSppta: any,
    tipeSurat: string,
    namaPemohon: string,
  ) {
    await this.pengajuanService.changeStatusById(idPengajuan, Status.MENUNGGU_VERIFIKASI_KAPRODI);
    const id_prodi = pengajuanSppta.mahasiswa.prodi?.kode_prodi || 0;
    const kaprodi = await this.petugasService.getPetugasByProdiAndRole(
      typeof id_prodi === "string" ? parseInt(id_prodi, 10) : id_prodi,
      ERole.KETUA_PRODI,
    );
    const kaprodiUuid = Array.isArray(kaprodi) ? kaprodi[0]?.uuid : (kaprodi as any)?.uuid;
    await this.progressService.create({
      idPengajuan,
      role: ERole.KETUA_PRODI,
      status: Status.MENUNGGU_VERIFIKASI_KAPRODI,
      uuidTujuan: kaprodiUuid,
    });
    if (kaprodiUuid) {
      this.notificationHelper.notifyApproverByUuid(
        kaprodiUuid,
        {
          subject: `Ada surat menunggu verifikasi (${tipeSurat})`,
          html: `Dengan hormat, terdapat surat dari ${namaPemohon} yang menunggu persetujuan Bapak/Ibu selaku Ketua Program Studi. Pengajuan surat dapat dilihat pada link berikut : ${process.env.FE_URL}`,
        },
        idPengajuan,
      ).catch(() => {});
    }
  }

  private async changeStatusHandleDitolak(
    idPengajuan: number,
    options: ChangeStatusOptions,
    dosenTujuan: any,
    pengajuanDetail: any,
    tipeSurat: string,
    namaPemohon: string,
  ) {
    await this.progressService.create({
      idPengajuan,
      role: options.role,
      status: options.status,
      keterangan: options.keterangan,
      uuidTujuan: dosenTujuan?.uuid,
    });
    await this.pengajuanService.changeStatusById(idPengajuan, options.status, options.keterangan);
    this.notificationHelper.notifyMahasiswa(
      pengajuanDetail?.uuid_mahasiswa || "",
      {
        subject: `Status surat anda: DITOLAK (${tipeSurat})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} DITOLAK. Keterangan: ${options.keterangan || "-"}.`,
      },
      idPengajuan,
    ).catch(() => {});
  }

  private async changeStatusHandleRevisi(
    idPengajuan: number,
    options: ChangeStatusOptions,
    dosenTujuan: any,
    pengajuanDetail: any,
    tipeSurat: string,
    namaPemohon: string,
  ) {
    await this.progressService.create({
      idPengajuan,
      role: options.role,
      status: options.status,
      keterangan: options.keterangan,
      uuidTujuan: dosenTujuan?.uuid,
    });
    await this.progressService.create({
      idPengajuan,
      role: options.roleTujuan!,
      status: Status.PERLU_DIREVISI_PEMOHON,
      keterangan: options.keterangan,
    });
    await this.pengajuanService.changeStatusById(idPengajuan, options.status, options.keterangan);
    this.notificationHelper.notifyMahasiswa(
      pengajuanDetail?.uuid_mahasiswa || "",
      {
        subject: `Status surat anda: PERLU REVISI (${tipeSurat})`,
        html: `Halo ${namaPemohon}, pengajuan surat (${tipeSurat}) dengan ID ${idPengajuan} memerlukan revisi. Keterangan: ${options.keterangan || "-"}.`,
      },
      idPengajuan,
    ).catch(() => {});
  }
}
