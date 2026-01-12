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
    const res = await client.query("SELECT id, name FROM admin WHERE name IS NULL OR name = '' LIMIT 50");
    console.log(`Found ${res.rowCount} rows with NULL or empty name`);
    if (res.rowCount > 0) console.table(res.rows);
  } catch (err) {
    console.error('Error running query:', err.message || err);
    process.exitCode = 2;
  } finally {
    await client.end();
  }
}

main();
