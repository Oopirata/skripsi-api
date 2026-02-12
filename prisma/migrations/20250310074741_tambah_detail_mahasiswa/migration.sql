-- AlterTable
ALTER TABLE "Mahasiswa" ADD COLUMN     "departemen" TEXT NOT NULL DEFAULT 'Informatika',
ADD COLUMN     "jenjang" TEXT NOT NULL DEFAULT 'S1',
ADD COLUMN     "prodi" TEXT NOT NULL DEFAULT 'Informatika',
ADD COLUMN     "tahunMasuk" TEXT NOT NULL DEFAULT '2021';
