// Script to add missing adminId column to user table in PostgreSQL
// Usage: node scripts/add_adminid_to_user.js

const { Client } = require('pg');

const client = new Client({
  user: 'postgres', // <-- update to your actual username
  host: 'localhost',
  database: 'new_project_db', // <-- update to your actual database name
  password: 'admin123', // <-- update to your actual password
  port: 5432,
});

async function addAdminIdColumn() {
  try {
    await client.connect();
    await client.query('ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "adminId" integer;');
    console.log('adminId column added to user table.');
  } catch (err) {
    console.error('Error adding adminId column:', err);
  } finally {
    await client.end();
  }
}

addAdminIdColumn();
