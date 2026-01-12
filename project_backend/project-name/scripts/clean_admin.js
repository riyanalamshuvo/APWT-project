const { Client } = require('pg');

async function main() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'admin123',
    database: 'new_project_db',
  });

  try {
    await client.connect();
    console.log('Connected to DB');
    const res = await client.query("DELETE FROM admin WHERE name IS NULL RETURNING id");
    console.log(`Deleted ${res.rowCount} rows from admin where name IS NULL`);
  } catch (err) {
    console.error('Error running query:', err.message || err);
    process.exitCode = 2;
  } finally {
    await client.end();
  }
}

main();
