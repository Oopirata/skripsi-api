-- AlterTable
ALTER TABLE "Progress" ADD COLUMN     "signature_id" INTEGER;

-- CreateTable
CREATE TABLE "TandaTangan" (
    "id" SERIAL NOT NULL,
    "uuid_user" TEXT NOT NULL,
    "nama_lengkap" TEXT NOT NULL,
    "jabatan" TEXT NOT NULL,
    "signature_url" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "TandaTangan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TandaTangan_uuid_user_jabatan_key" ON "TandaTangan"("uuid_user", "jabatan");

-- AddForeignKey
ALTER TABLE "TandaTangan" ADD CONSTRAINT "TandaTangan_uuid_user_fkey" FOREIGN KEY ("uuid_user") REFERENCES "User"("uuid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_signature_id_fkey" FOREIGN KEY ("signature_id") REFERENCES "TandaTangan"("id") ON DELETE SET NULL ON UPDATE CASCADE;
