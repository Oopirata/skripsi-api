/*
  Warnings:

  - You are about to drop the column `departemen` on the `Mahasiswa` table. All the data in the column will be lost.
  - You are about to drop the column `prodi` on the `Mahasiswa` table. All the data in the column will be lost.
  - You are about to drop the column `departemen` on the `Pegawai` table. All the data in the column will be lost.
  - You are about to drop the column `signature_url` on the `Pegawai` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "Jenjang" AS ENUM ('S1', 'S2', 'S3');

-- AlterTable
ALTER TABLE "Mahasiswa" DROP COLUMN "departemen",
DROP COLUMN "prodi",
ADD COLUMN     "alamat" TEXT,
ADD COLUMN     "id_departemen" INTEGER,
ADD COLUMN     "id_prodi" INTEGER,
ADD COLUMN     "no_hp" TEXT,
ADD COLUMN     "tanggal_lahir" TIMESTAMP(3),
ADD COLUMN     "tempat_lahir" TEXT;

-- AlterTable
ALTER TABLE "Pegawai" DROP COLUMN "departemen",
DROP COLUMN "signature_url",
ADD COLUMN     "id_departemen" INTEGER,
ADD COLUMN     "id_prodi" INTEGER,
ADD COLUMN     "no_hp" TEXT;

-- AlterTable
ALTER TABLE "SuratMahasiswa" ADD COLUMN     "state_surat" VARCHAR;

-- CreateTable
CREATE TABLE "Departemen" (
    "id_departemen" SERIAL NOT NULL,
    "nama_departemen" TEXT NOT NULL,
    "kode_departemen" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Departemen_pkey" PRIMARY KEY ("id_departemen")
);

-- CreateTable
CREATE TABLE "ProgramStudi" (
    "id_prodi" SERIAL NOT NULL,
    "nama_prodi" TEXT NOT NULL,
    "kode_prodi" TEXT NOT NULL,
    "jenjang" "Jenjang" NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "id_departemen" INTEGER NOT NULL,

    CONSTRAINT "ProgramStudi_pkey" PRIMARY KEY ("id_prodi")
);

-- CreateIndex
CREATE UNIQUE INDEX "Departemen_kode_departemen_key" ON "Departemen"("kode_departemen");

-- CreateIndex
CREATE UNIQUE INDEX "ProgramStudi_kode_prodi_key" ON "ProgramStudi"("kode_prodi");

-- AddForeignKey
ALTER TABLE "Mahasiswa" ADD CONSTRAINT "Mahasiswa_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "Departemen"("id_departemen") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mahasiswa" ADD CONSTRAINT "Mahasiswa_id_prodi_fkey" FOREIGN KEY ("id_prodi") REFERENCES "ProgramStudi"("id_prodi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pegawai" ADD CONSTRAINT "Pegawai_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "Departemen"("id_departemen") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pegawai" ADD CONSTRAINT "Pegawai_id_prodi_fkey" FOREIGN KEY ("id_prodi") REFERENCES "ProgramStudi"("id_prodi") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgramStudi" ADD CONSTRAINT "ProgramStudi_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "Departemen"("id_departemen") ON DELETE RESTRICT ON UPDATE CASCADE;
