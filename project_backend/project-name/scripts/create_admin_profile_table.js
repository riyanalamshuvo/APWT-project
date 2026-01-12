const { Client } = require('pg');

// DB connection settings - match values from src/app.module.ts
const config = {
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'admin123',
  database: 'new_project_db',
};

async function run() {
  const client = new Client(config);
  try {
    await client.connect();
    console.log('Connected to Postgres.');

    const createSql = `
      CREATE TABLE IF NOT EXISTS public.admin_profile (
        "id" serial PRIMARY KEY,
        "address" text NOT NULL,
        "phone" varchar(100) NOT NULL,
        "adminId" integer,
        CONSTRAINT fk_admin_profile_admin FOREIGN KEY ("adminId") REFERENCES public.admin(id) ON DELETE SET NULL
      );
    `;

    await client.query(createSql);
    console.log('CREATE TABLE executed.');

    const checkSql = `
      SELECT table_schema, table_name
      FROM information_schema.tables
      WHERE table_name = 'admin_profile'
      ORDER BY table_schema, table_name;
    `;

    const res = await client.query(checkSql);
    if (res.rows.length) {
      console.log('Table admin_profile exists in the database:');
      console.table(res.rows);
    } else {
      console.log('Table admin_profile was NOT found after CREATE TABLE.');
    }

  } catch (err) {
    console.error('Error while creating admin_profile table:', err.message || err);
    process.exitCode = 2;
  } finally {
    await client.end();
  }
}

run();
