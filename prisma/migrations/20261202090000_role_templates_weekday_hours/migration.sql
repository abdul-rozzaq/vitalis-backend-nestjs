ALTER TYPE "user_roles" ADD VALUE 'SANITARKA';
ALTER TABLE "shift_templates" ADD COLUMN "staffRole" TEXT;
ALTER TABLE "shifts" ADD COLUMN "requiredSanitars" INTEGER NOT NULL DEFAULT 0;
CREATE TABLE "fixed_schedule_hours" (
  "scheduleId" TEXT NOT NULL REFERENCES "fixed_work_schedules"("id") ON DELETE CASCADE,
  "day" INTEGER NOT NULL CHECK ("day" BETWEEN 1 AND 7),
  "startTime" VARCHAR(5) NOT NULL,
  "endTime" VARCHAR(5) NOT NULL,
  PRIMARY KEY ("scheduleId", "day")
);
