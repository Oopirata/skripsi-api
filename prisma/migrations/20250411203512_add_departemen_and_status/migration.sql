-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "Status" ADD VALUE 'MENUNGGU_VERIFIKASI_ADMIN_DEPARTEMEN';
ALTER TYPE "Status" ADD VALUE 'PERLU_DIREVISI_ADMIN_DEPARTEMEN';
ALTER TYPE "Status" ADD VALUE 'DISETUJUI_ADMIN_DEPARTEMEN';
ALTER TYPE "Status" ADD VALUE 'DITOLAK_ADMIN_DEPARTEMEN';

-- AlterTable
ALTER TABLE "Pegawai" ADD COLUMN     "departemen" TEXT DEFAULT 'Informatika';
