// Simple migration runner: executes SQL files in this folder in lexical order
const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function run() {
  const dir = __dirname;
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  console.log('Running migrations:', files);
  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), 'utf-8');
    console.log(`Applying: ${file}`);
    await db.query(sql);
  }
  console.log('Migrations complete.');
}

run()
  .catch((err) => {
    console.error('Migration error:', err);
    process.exitCode = 1;
  })
  .finally(() => db.pool.end());


