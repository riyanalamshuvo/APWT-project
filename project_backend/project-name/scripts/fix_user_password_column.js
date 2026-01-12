// Script to fix the "password" column issue in the "user" table for PostgreSQL
// Usage: node scripts/fix_user_password_column.js

const { Client } = require('pg');

const client = new Client({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'new_project_db',
  password: process.env.DB_PASS || 'admin123',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
});

async function fixPasswordColumn() {
  try {
    await client.connect();
    await client.query('ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "password" character varying;');
    await client.query("UPDATE \"user\" SET \"password\" = 'changeme' WHERE \"password\" IS NULL;");
    await client.query('ALTER TABLE "user" ALTER COLUMN "password" SET NOT NULL;');
    console.log('Password column fixed successfully.');
  } catch (err) {
    console.error('Error fixing password column:', err);
  } finally {
    await client.end();
  }
}

fixPasswordColumn();
