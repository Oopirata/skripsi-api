/*
  Warnings:

  - The primary key for the `Mahasiswa` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `uuid_mahasiswa` to the `SuratMahasiswa` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "SuratMahasiswa" DROP CONSTRAINT "SuratMahasiswa_nim_mahasiswa_fkey";

-- AlterTable
ALTER TABLE "Mahasiswa" DROP CONSTRAINT "Mahasiswa_pkey",
ALTER COLUMN "nim" DROP NOT NULL,
ALTER COLUMN "departemen" DROP NOT NULL,
ALTER COLUMN "departemen" DROP DEFAULT,
ALTER COLUMN "jenjang" DROP NOT NULL,
ALTER COLUMN "jenjang" DROP DEFAULT,
ALTER COLUMN "prodi" DROP NOT NULL,
ALTER COLUMN "prodi" DROP DEFAULT,
ALTER COLUMN "tahunMasuk" DROP NOT NULL,
ALTER COLUMN "tahunMasuk" DROP DEFAULT,
ADD CONSTRAINT "Mahasiswa_pkey" PRIMARY KEY ("uuid");

-- AlterTable
ALTER TABLE "SuratMahasiswa" ADD COLUMN     "uuid_mahasiswa" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "SuratMahasiswa" ADD CONSTRAINT "SuratMahasiswa_uuid_mahasiswa_fkey" FOREIGN KEY ("uuid_mahasiswa") REFERENCES "Mahasiswa"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;
