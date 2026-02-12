-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "Status" ADD VALUE 'MENUNGGU_VERIFIKASI_SEKRETARIS_KADEP';
ALTER TYPE "Status" ADD VALUE 'PERLU_DIREVISI_SEKRETARIS_KADEP';
ALTER TYPE "Status" ADD VALUE 'DISETUJUI_SEKRETARIS_KADEP';
ALTER TYPE "Status" ADD VALUE 'DITOLAK_SEKRETARIS_KADEP';
ALTER TYPE "Status" ADD VALUE 'MENUNGGU_VERIFIKASI_KADEP';
ALTER TYPE "Status" ADD VALUE 'PERLU_DIREVISI_KADEP';
ALTER TYPE "Status" ADD VALUE 'DISETUJUI_KADEP';
ALTER TYPE "Status" ADD VALUE 'DITOLAK_KADEP';
