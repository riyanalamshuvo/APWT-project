// Check existing users in the database
const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  host: process.env.DATABASE_HOST || 'localhost',
  port: process.env.DATABASE_PORT || 5432,
  user: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'admin123',
  database: process.env.DATABASE_NAME || 'new_project_db',
});

async function checkUsers() {
  try {
    await client.connect();
    console.log('Connected to database\n');

    // Check users table
    const usersResult = await client.query('SELECT id, "fullName", email, role, status FROM "user" LIMIT 10');
    console.log('=== USERS TABLE ===');
    if (usersResult.rows.length === 0) {
      console.log('No users found in the database!');
      console.log('\nYou need to register a user first using:');
      console.log('POST http://localhost:3000/auth/register');
      console.log('Body: { "name": "Test User", "email": "test@example.com", "password": "password123" }');
    } else {
      console.table(usersResult.rows);
    }

    // Check admins table
    console.log('\n=== ADMINS TABLE ===');
    try {
      const adminsResult = await client.query('SELECT id, name, email FROM admin LIMIT 10');
      if (adminsResult.rows.length === 0) {
        console.log('No admins found!');
      } else {
        console.table(adminsResult.rows);
      }
    } catch (e) {
      console.log('Admin table not found or error:', e.message);
    }

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

checkUsers();
