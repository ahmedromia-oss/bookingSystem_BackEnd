import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedCategories1756316034425 implements MigrationInterface {
    name = '1756316034425'

     public async up(queryRunner: QueryRunner): Promise<void> {
    // Insert seed categories
    await queryRunner.query(`
      INSERT INTO category (id, title, "createdAt", "updatedAt") VALUES
      (gen_random_uuid(), 'Cardiology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Dermatology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Neurology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Orthopedics', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Pediatrics', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Psychiatry', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Radiology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Emergency Medicine', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Internal Medicine', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Surgery', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Obstetrics & Gynecology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Ophthalmology', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Dentistry', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Physical Therapy', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
      (gen_random_uuid(), 'Laboratory Services', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove seed categories
    await queryRunner.query(`
      DELETE FROM category WHERE title IN (
        'Cardiology',
        'Dermatology', 
        'Neurology',
        'Orthopedics',
        'Pediatrics',
        'Psychiatry',
        'Radiology',
        'Emergency Medicine',
        'Internal Medicine',
        'Surgery',
        'Obstetrics & Gynecology',
        'Ophthalmology',
        'Dentistry',
        'Physical Therapy',
        'Laboratory Services'
      )
    `);
  }
}


