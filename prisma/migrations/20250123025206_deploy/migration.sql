-- AlterTable
ALTER TABLE "Disposisi" ADD COLUMN     "status" "Status";

-- AlterTable
ALTER TABLE "SuratKeluar" ALTER COLUMN "nomor_surat" DROP NOT NULL;
