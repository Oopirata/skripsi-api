-- AlterTable
ALTER TABLE "SuratKeluar" ADD COLUMN     "tipe_suratId" TEXT DEFAULT 'ak15';

-- AddForeignKey
ALTER TABLE "SuratKeluar" ADD CONSTRAINT "SuratKeluar_tipe_suratId_fkey" FOREIGN KEY ("tipe_suratId") REFERENCES "MasterSurat"("id") ON DELETE SET NULL ON UPDATE CASCADE;
