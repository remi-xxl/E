/*
  Warnings:

  - You are about to drop the column `completed` on the `JobReport` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `JobReport` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."ReportStatus" AS ENUM ('PENDING', 'COMPLETED');

-- AlterTable
ALTER TABLE "public"."JobReport" DROP COLUMN "completed",
ADD COLUMN     "photUrl" TEXT,
ADD COLUMN     "status" "public"."ReportStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;
