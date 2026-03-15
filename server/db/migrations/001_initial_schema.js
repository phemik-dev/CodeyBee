exports.up = (pgm) => {
  // This migration represents the initial schema state.
  // The actual schema is defined in schema.sql.
  // Future changes should be added as new migration files.
  pgm.sql(`
    -- Mark this migration as applied without executing the schema
    -- since the database was initialized from schema.sql
    SELECT 1;
  `);
};

exports.down = (pgm) => {
  pgm.sql('SELECT 1;');
};
