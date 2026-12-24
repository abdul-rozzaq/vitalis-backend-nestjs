-- DropForeignKey
ALTER TABLE "fixed_schedule_hours" DROP CONSTRAINT "fixed_schedule_hours_scheduleId_fkey";

-- AlterTable
ALTER TABLE "invoice_items" ADD COLUMN     "createdById" TEXT;

-- AddForeignKey
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fixed_schedule_hours" ADD CONSTRAINT "fixed_schedule_hours_scheduleId_fkey" FOREIGN KEY ("scheduleId") REFERENCES "fixed_work_schedules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
