import { MigrationInterface, QueryRunner } from "typeorm";

export class EditBookingDate1797853175923 implements MigrationInterface {
    name = 'EditBookingDate1797853175923'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "date" DROP DEFAULT`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "date" SET DEFAULT now()`);
    }

}
