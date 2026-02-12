-- AlterTable
ALTER TABLE "Disposisi" ADD COLUMN     "suratKeluarId" INTEGER,
ALTER COLUMN "id_surat" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Disposisi" ADD CONSTRAINT "Disposisi_id_surat_fkey" FOREIGN KEY ("id_surat") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disposisi" ADD CONSTRAINT "Disposisi_suratKeluarId_fkey" FOREIGN KEY ("suratKeluarId") REFERENCES "SuratKeluar"("id") ON DELETE SET NULL ON UPDATE CASCADE;
