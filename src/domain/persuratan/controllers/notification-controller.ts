import db from "../../../infrastructure/database/db";
import { EmailLogService } from "../services/email-log-service";
import { MailService } from "../services/mail-service";


export abstract class NotificationController {
    public static mailService = new MailService();
    public static emailLogService = new EmailLogService(db);

    public static async NotifyMahasiswa (
        uuidMahasiswa: string,
        content: { subject: string; html: string },
        pengajuanId?: number
    ) {
        try {
            if (!uuidMahasiswa) return;
            const user = await db.user.findUnique({
            where: { uuid: uuidMahasiswa },
            select: { email: true, name: true },
            });
            if (!user?.email) return;
            const toEmail = user.email;
            // Fire-and-forget email + logging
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
        } catch (e) {
            console.warn("Gagal mengirim email mahasiswa:", e);
        }
    }
}