/*
  Warnings:

  - You are about to drop the column `imagem` on the `produto` table. All the data in the column will be lost.
  - Added the required column `imagemUrl` to the `Produto` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `produto` DROP COLUMN `imagem`,
    ADD COLUMN `descricao` VARCHAR(191) NULL,
    ADD COLUMN `imagemUrl` VARCHAR(191) NOT NULL;
