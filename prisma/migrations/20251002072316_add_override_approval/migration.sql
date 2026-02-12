-- Add override audit fields to Progress and clean duplicates

-- Add columns if not exist (Postgres doesn't support IF NOT EXISTS for ADD COLUMN before v11, keep simple)
ALTER TABLE "Progress"
  ADD COLUMN "is_override" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "override_reason" TEXT,
  ADD COLUMN "original_role" INTEGER,
  ADD COLUMN "override_by_uuid" TEXT,
  ADD COLUMN "override_at" TIMESTAMP(3);

-- Create FK to User for override_by_uuid
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_override_by_uuid_fkey" FOREIGN KEY ("override_by_uuid") REFERENCES "User"("uuid") ON DELETE SET NULL ON UPDATE CASCADE;
