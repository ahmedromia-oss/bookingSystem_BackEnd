import { MigrationInterface, QueryRunner } from "typeorm";

export class FixingForigenKey1756216070049 implements MigrationInterface {
    name = 'FixingForigenKey1756216070049'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "time_slot" DROP CONSTRAINT "FK_01abf772c293db2c594dfe7eb67"`);
        await queryRunner.query(`ALTER TABLE "time_slot" DROP CONSTRAINT "REL_01abf772c293db2c594dfe7eb6"`);
        await queryRunner.query(`ALTER TABLE "time_slot" DROP COLUMN "bookingId"`);
        await queryRunner.query(`ALTER TABLE "time_slot" ADD CONSTRAINT "UQ_ec7da0fbe4b2f6a56ab1544fa4a" UNIQUE ("bookingSlotId")`);
        await queryRunner.query(`ALTER TABLE "time_slot" ADD CONSTRAINT "FK_ec7da0fbe4b2f6a56ab1544fa4a" FOREIGN KEY ("bookingSlotId") REFERENCES "booking"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "time_slot" DROP CONSTRAINT "FK_ec7da0fbe4b2f6a56ab1544fa4a"`);
        await queryRunner.query(`ALTER TABLE "time_slot" DROP CONSTRAINT "UQ_ec7da0fbe4b2f6a56ab1544fa4a"`);
        await queryRunner.query(`ALTER TABLE "time_slot" ADD "bookingId" uuid`);
        await queryRunner.query(`ALTER TABLE "time_slot" ADD CONSTRAINT "REL_01abf772c293db2c594dfe7eb6" UNIQUE ("bookingId")`);
        await queryRunner.query(`ALTER TABLE "time_slot" ADD CONSTRAINT "FK_01abf772c293db2c594dfe7eb67" FOREIGN KEY ("bookingId") REFERENCES "booking"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

}
