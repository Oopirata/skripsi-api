import { Elysia, t } from "elysia";
import { MailService } from "../../../domain/persuratan/services/mail-service";

export const devRoutes = new Elysia({ prefix: "/dev" })
  .post(
    "/test-email",
    async ({ body, set }) => {
      const { to, subject, html } = body as { to: string; subject?: string; html?: string };
      const mail = new MailService();
      const res = await mail.sendMail(
        to,
        subject || "Test Email - Persuratan FSM",
        html || "<p>Ini email uji dari Persuratan FSM.</p>"
      );

      set.status = 200;
      return { status: res.success ? "Success" : "Failed", info: (res as any).info, error: (res as any).error };
    },
    {
      body: t.Object({
        to: t.String({ format: "email" }),
        subject: t.Optional(t.String()),
        html: t.Optional(t.String()),
      }),
    }
  );
