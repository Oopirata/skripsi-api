-- AlterTable
ALTER TABLE "Progress" ADD COLUMN     "uuidTujuan" TEXT;

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_uuidTujuan_fkey" FOREIGN KEY ("uuidTujuan") REFERENCES "User"("uuid") ON DELETE SET NULL ON UPDATE CASCADE;
