/*
  Warnings:

  - You are about to drop the column `description` on the `JobReport` table. All the data in the column will be lost.
  - Added the required column `report` to the `JobReport` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."JobReport" DROP COLUMN "description",
ADD COLUMN     "report" TEXT NOT NULL;
