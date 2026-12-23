export class EditBookingDate1797853175923 {
    name = 'EditBookingDate1797853175923';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "date" DROP DEFAULT`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "date" SET DEFAULT now()`);
    }
}
//# sourceMappingURL=1797853175923-Edit_bookingDate.js.map