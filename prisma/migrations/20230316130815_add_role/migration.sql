/*
  Warnings:

  - You are about to alter the column `time` on the `Event` table. The data in that column could be lost. The data in that column will be cast from `Timestamp(0)` to `Timestamp`.

*/
-- AlterTable
ALTER TABLE `Event` MODIFY `time` TIMESTAMP NULL;

-- AlterTable
ALTER TABLE `User` ADD COLUMN `role` ENUM('member', 'admin') NOT NULL DEFAULT 'member';
