// Payment repository: per-application payments and aggregates
const db = require('../config/db');

async function insertUnpaid(studentId, applicationId, amount) {
  await db.query('INSERT INTO payments (student_id, application_id, amount, status) VALUES ($1,$2,$3,$4)', [
    studentId,
    applicationId,
    amount,
    'Unpaid'
  ]);
}

async function sumPaidForApplication(studentId, applicationId) {
  const res = await db.query(
    `SELECT COALESCE(SUM(CASE WHEN status='Paid' THEN amount ELSE 0 END),0)::numeric(12,2) as paid
     FROM payments WHERE student_id=$1 AND application_id=$2`,
    [studentId, applicationId]
  );
  return Number(res.rows[0].paid);
}

async function listForStudent(studentId) {
  const res = await db.query(
    `SELECT p.*, a.id as application_id, c.name as course_name
     FROM payments p
     LEFT JOIN applications a ON a.id=p.application_id
     LEFT JOIN courses c ON c.id=a.course_id
     WHERE p.student_id=$1
     ORDER BY p.created_at DESC`,
    [studentId]
  );
  return res.rows;
}

async function listForAdmin() {
  const res = await db.query(
    'SELECT p.*, u.name as student_name, c.name as course_name FROM payments p JOIN students s ON s.id=p.student_id JOIN users u ON u.id=s.user_id LEFT JOIN applications a ON a.id=p.application_id LEFT JOIN courses c ON c.id=a.course_id ORDER BY p.created_at DESC'
  );
  return res.rows;
}

async function updateStatus(id, status) {
  await db.query('UPDATE payments SET status=$1 WHERE id=$2', [status, id]);
}

module.exports = {
  insertUnpaid,
  sumPaidForApplication,
  listForStudent,
  listForAdmin,
  updateStatus
};


