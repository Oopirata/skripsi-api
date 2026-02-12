/*
  Warnings:

  - Added the required column `signature_url` to the `Pegawai` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Pegawai" ADD COLUMN     "signature_url" TEXT;

-- CreateTable
CREATE TABLE "PembimbingMapping" (
    "id" SERIAL NOT NULL,
    "uuid_mahasiswa" TEXT NOT NULL,
    "pembimbing1_uuid" TEXT NOT NULL,
    "pembimbing2_uuid" TEXT,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "PembimbingMapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PembimbingMapping_uuid_mahasiswa_key" ON "PembimbingMapping"("uuid_mahasiswa");

-- AddForeignKey
ALTER TABLE "PembimbingMapping" ADD CONSTRAINT "PembimbingMapping_uuid_mahasiswa_fkey" FOREIGN KEY ("uuid_mahasiswa") REFERENCES "Mahasiswa"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;
