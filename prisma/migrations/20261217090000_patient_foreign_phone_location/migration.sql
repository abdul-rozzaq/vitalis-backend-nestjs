-- AlterTable
ALTER TABLE "patients" ADD COLUMN     "city" VARCHAR(128),
ADD COLUMN     "country" VARCHAR(64),
ALTER COLUMN "phone_number" SET DATA TYPE VARCHAR(16);
