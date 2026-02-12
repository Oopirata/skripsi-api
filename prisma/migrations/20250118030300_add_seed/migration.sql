-- CreateEnum
CREATE TYPE "Status" AS ENUM ('DISETUJUI', 'DITOLAK', 'ANTREAN', 'REVISI', 'TOLAK', 'TERBIT');

-- CreateTable
CREATE TABLE "User" (
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("uuid")
);

-- CreateTable
CREATE TABLE "HakAkses" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "role" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "HakAkses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Role" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mahasiswa" (
    "nim" TEXT NOT NULL,
    "uuid" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Mahasiswa_pkey" PRIMARY KEY ("nim")
);

-- CreateTable
CREATE TABLE "Pegawai" (
    "nip" TEXT NOT NULL,
    "uuid" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "jabatan" TEXT NOT NULL,

    CONSTRAINT "Pegawai_pkey" PRIMARY KEY ("nip")
);

-- CreateTable
CREATE TABLE "Komentar" (
    "id" SERIAL NOT NULL,
    "id_surat" INTEGER,
    "komentator" TEXT NOT NULL,
    "komentar" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "id_surat_keluar" INTEGER,

    CONSTRAINT "Komentar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Progress" (
    "id" SERIAL NOT NULL,
    "id_surat" INTEGER,
    "roleId" INTEGER NOT NULL,
    "status" "Status" NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "id_surat_keluar" INTEGER,

    CONSTRAINT "Progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SuratMahasiswa" (
    "id" SERIAL NOT NULL,
    "nim_mahasiswa" TEXT NOT NULL,
    "tanggal_pengajuan" TIMESTAMP(3) NOT NULL,
    "tipe_suratId" TEXT NOT NULL,
    "status" "Status" NOT NULL,
    "keterangan_surat" TEXT NOT NULL,
    "information" TEXT NOT NULL,
    "surat_generateId" INTEGER,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "SuratMahasiswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lampiran" (
    "id" SERIAL NOT NULL,
    "id_surat" INTEGER,
    "link_lampiran" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "id_surat_keluar" INTEGER,

    CONSTRAINT "Lampiran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MasterSurat" (
    "id" TEXT NOT NULL,
    "nama_surat" TEXT NOT NULL,
    "schema" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "MasterSurat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Log" (
    "id" SERIAL NOT NULL,
    "id_surat" INTEGER NOT NULL,
    "user" INTEGER NOT NULL,
    "role" TEXT NOT NULL,
    "activity" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Log_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Disposisi" (
    "id" SERIAL NOT NULL,
    "nip_petugas" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "keterangan" TEXT,
    "id_surat" INTEGER NOT NULL,

    CONSTRAINT "Disposisi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SuratKeluar" (
    "id" SERIAL NOT NULL,
    "nomor_surat" TEXT NOT NULL,
    "lampiran" TEXT,
    "hal" TEXT NOT NULL,
    "tanggal_surat" TIMESTAMP(3) NOT NULL,
    "tujuan_surat" JSONB NOT NULL,
    "isi_surat" TEXT NOT NULL,
    "tembusan" JSONB NOT NULL,
    "ttd_id" TEXT NOT NULL,
    "surat_masuk_id" INTEGER,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "status" "Status",

    CONSTRAINT "SuratKeluar_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Mahasiswa_uuid_key" ON "Mahasiswa"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "Pegawai_uuid_key" ON "Pegawai"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "SuratKeluar_nomor_surat_key" ON "SuratKeluar"("nomor_surat");

-- AddForeignKey
ALTER TABLE "HakAkses" ADD CONSTRAINT "HakAkses_role_fkey" FOREIGN KEY ("role") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HakAkses" ADD CONSTRAINT "HakAkses_uuid_fkey" FOREIGN KEY ("uuid") REFERENCES "User"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mahasiswa" ADD CONSTRAINT "Mahasiswa_uuid_fkey" FOREIGN KEY ("uuid") REFERENCES "User"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pegawai" ADD CONSTRAINT "Pegawai_uuid_fkey" FOREIGN KEY ("uuid") REFERENCES "User"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Komentar" ADD CONSTRAINT "Komentar_id_surat_fkey" FOREIGN KEY ("id_surat") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Komentar" ADD CONSTRAINT "Komentar_id_surat_keluar_fkey" FOREIGN KEY ("id_surat_keluar") REFERENCES "SuratKeluar"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_id_surat_fkey" FOREIGN KEY ("id_surat") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_id_surat_keluar_fkey" FOREIGN KEY ("id_surat_keluar") REFERENCES "SuratKeluar"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuratMahasiswa" ADD CONSTRAINT "SuratMahasiswa_nim_mahasiswa_fkey" FOREIGN KEY ("nim_mahasiswa") REFERENCES "Mahasiswa"("nim") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuratMahasiswa" ADD CONSTRAINT "SuratMahasiswa_surat_generateId_fkey" FOREIGN KEY ("surat_generateId") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuratMahasiswa" ADD CONSTRAINT "SuratMahasiswa_tipe_suratId_fkey" FOREIGN KEY ("tipe_suratId") REFERENCES "MasterSurat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lampiran" ADD CONSTRAINT "Lampiran_id_surat_fkey" FOREIGN KEY ("id_surat") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lampiran" ADD CONSTRAINT "Lampiran_id_surat_keluar_fkey" FOREIGN KEY ("id_surat_keluar") REFERENCES "SuratKeluar"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuratKeluar" ADD CONSTRAINT "SuratKeluar_surat_masuk_id_fkey" FOREIGN KEY ("surat_masuk_id") REFERENCES "SuratMahasiswa"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuratKeluar" ADD CONSTRAINT "SuratKeluar_ttd_id_fkey" FOREIGN KEY ("ttd_id") REFERENCES "Pegawai"("nip") ON DELETE RESTRICT ON UPDATE CASCADE;
