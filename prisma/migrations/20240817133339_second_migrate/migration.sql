/*
  Warnings:

  - You are about to alter the column `time` on the `Event` table. The data in that column could be lost. The data in that column will be cast from `Timestamp(0)` to `Timestamp`.

*/
-- AlterTable
ALTER TABLE `Certificate` MODIFY `userId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `Event` MODIFY `time` TIMESTAMP NULL;
