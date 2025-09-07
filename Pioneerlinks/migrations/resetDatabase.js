// Drops all known tables. For demo convenience only.
const db = require('../config/db');

const tables = [
  'documents',
  'messages',
  'payments',
  'applications',
  'appointments',
  'courses',
  'institutions',
  'consultants',
  'students',
  'users'
];

async function reset() {
  for (const t of tables) {
    console.log('Dropping table if exists:', t);
    await db.query(`DROP TABLE IF EXISTS ${t} CASCADE;`);
  }
}

reset()
  .catch((err) => {
    console.error('Reset error:', err);
    process.exitCode = 1;
  })
  .finally(() => db.pool.end());


