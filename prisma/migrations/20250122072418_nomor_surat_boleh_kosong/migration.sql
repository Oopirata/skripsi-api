-- DropIndex
DROP INDEX "SuratKeluar_nomor_surat_key";

-- AlterTable
ALTER TABLE "SuratKeluar" ALTER COLUMN "nomor_surat" SET DEFAULT '-';
