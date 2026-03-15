exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE users ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT false;
    ALTER TABLE projects ADD COLUMN IF NOT EXISTS client_name VARCHAR(255);
    DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'assessment_type' AND typname IN (
        SELECT t.typname FROM pg_type t JOIN pg_enum e ON t.oid = e.enumtypid WHERE e.enumlabel = 'ai_readiness'
      )) THEN
        ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'ai_readiness';
        ALTER TYPE assessment_type ADD VALUE IF NOT EXISTS 'ai_evaluation';
      END IF;
    END $$;
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    ALTER TABLE users DROP COLUMN IF EXISTS onboarding_completed;
    ALTER TABLE projects DROP COLUMN IF EXISTS client_name;
  `);
};
