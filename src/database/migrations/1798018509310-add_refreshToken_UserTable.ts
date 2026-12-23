import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRefreshTokenUserTable1798018509310 implements MigrationInterface {
    name = 'AddRefreshTokenUserTable1798018509310'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "hashedRefreshToken" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "hashedRefreshToken"`);
    }

}
