// Course repository: course listings with institutions
const db = require('../config/db');

async function listWithInstitution() {
  const res = await db.query(
    'SELECT c.*, i.name AS institution_name FROM courses c JOIN institutions i ON i.id=c.institution_id ORDER BY c.id ASC'
  );
  return res.rows;
}

module.exports = { listWithInstitution };


