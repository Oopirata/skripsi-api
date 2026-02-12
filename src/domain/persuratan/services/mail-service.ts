import nodemailer, { Transporter } from "nodemailer";

type SendResult = { success: true; info: any } | { success: false; error: any };

export class MailService {
  private transporter: Transporter | null = null;
  private readonly enabled: boolean;
  private readonly from: string;

  constructor(transporter?: Transporter | null) {
    this.enabled = (process.env.MAIL_ENABLED || "false").toLowerCase() === "true";
    this.from = process.env.MAIL_FROM || "no-reply@example.com";

    if (transporter) {
      this.transporter = transporter;
    } else if (this.enabled) {
      const host = process.env.SMTP_HOST;
      const port = parseInt(process.env.SMTP_PORT || "587", 10);
      const user = process.env.SMTP_USER;
      const pass = process.env.SMTP_PASS;

      if (!host || !user || !pass) {
        console.warn("[MailService] MAIL_ENABLED=true but SMTP config is incomplete. Emails will be disabled.");
      } else {
        this.transporter = nodemailer.createTransport({
          host,
          port,
          secure: port === 465, // true for 465, false for other ports
          auth: { user, pass },
        });
      }
    }
  }

  public async sendMail(to: string | string[], subject: string, html: string, text?: string): Promise<SendResult> {
    if (!this.enabled || !this.transporter) {
      return { success: true, info: { disabled: true } };
    }

    try {
      const info = await this.transporter.sendMail({
        from: this.from,
        to,
        subject,
        html,
        text,
      });
      return { success: true, info };
    } catch (error) {
      console.error("[MailService] sendMail error:", error);
      return { success: false, error };
    }
  }
}
