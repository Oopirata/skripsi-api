import { PrismaClient } from "@prisma/client";

export interface EmailLogInput {
  pengajuanId?: number | null;
  toEmail: string;
  subject: string;
  body: string;
  success: boolean;
  attempts?: number;
  lastError?: string | null;
  messageId?: string | null;
}

export class EmailLogService {
  constructor(private readonly db: PrismaClient) {}

  public async insertEmailLog(input: EmailLogInput) {
    const client: any = this.db as any;
    return client.emailLog.create({
      data: {
        pengajuanId: input.pengajuanId ?? null,
        toEmail: input.toEmail,
        subject: input.subject,
        body: input.body,
        success: input.success,
        attempts: input.attempts ?? 1,
        lastError: input.lastError ?? null,
        messageId: input.messageId ?? null,
      },
    });
  }
}
