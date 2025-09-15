/*
  Warnings:

  - You are about to drop the column `photUrl` on the `JobReport` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."JobReport" DROP COLUMN "photUrl",
ADD COLUMN     "photoUrl" TEXT;
