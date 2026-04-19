import { MailService } from "../services/mail-service";
import { EmailLogService } from "../services/email-log-service";
import { PetugasService } from "../services/petugas-service";
import db from "../../../infrastructure/database/db";

export class NotificationHelper {
  constructor(
    private readonly mailService: MailService,
    private readonly emailLogService: EmailLogService,
    private readonly petugasService: PetugasService,
  ) {}

  // Private helper: logika send mail + logging yang sebelumnya duplikat
  private async sendMailWithLog(
    toEmail: string,
    content: { subject: string; html: string },
    pengajuanId?: number,
  ) {
    this.mailService
      .sendMail(toEmail, content.subject, content.html)
      .then(async (res: any) => {
        const isDisabled = !!res?.info?.disabled;
        await this.emailLogService.insertEmailLog({
          pengajuanId: pengajuanId ?? null,
          toEmail,
          subject: content.subject,
          body: content.html,
          success: res.success && !isDisabled,
          messageId:
            res.success && !isDisabled ? res.info?.messageId || null : null,
          lastError: !res.success
            ? String(res.error)
            : isDisabled
              ? "mail disabled"
              : null,
        });
      })
      .catch(async (err) => {
        await this.emailLogService.insertEmailLog({
          pengajuanId: pengajuanId ?? null,
          toEmail,
          subject: content.subject,
          body: content.html,
          success: false,
          lastError: String(err),
        });
      });
  }

  // Kirim email ke approver berdasarkan uuid pegawai
  public async notifyApproverByUuid(
    uuid: string,
    content: { subject: string; html: string },
    pengajuanId?: number,
  ) {
    try {
      const pegawai = await this.petugasService.getPetugasByuuid(uuid);
      const toEmail = (pegawai as any)?.user?.email || (pegawai as any)?.email;
      if (!toEmail) return;
      await this.sendMailWithLog(toEmail, content, pengajuanId);
    } catch (e) {
      console.warn("Gagal mengirim email approver:", e);
    }
  }

  // Kirim email ke mahasiswa berdasarkan uuid user
  public async notifyMahasiswa(
    uuidMahasiswa: string,
    content: { subject: string; html: string },
    pengajuanId?: number,
  ) {
    try {
      if (!uuidMahasiswa) return;
      const user = await db.user.findUnique({
        where: { uuid: uuidMahasiswa },
        select: { email: true, name: true },
      });
      if (!user?.email) return;
      await this.sendMailWithLog(user.email, content, pengajuanId);
    } catch (e) {
      console.warn("Gagal mengirim email mahasiswa:", e);
    }
  }
}
