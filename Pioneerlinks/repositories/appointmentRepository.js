// Appointment repository
const db = require('../config/db');

async function create(studentId, consultantId, date, time) {
  await db.query(
    'INSERT INTO appointments (student_id, consultant_id, date, time, status) VALUES ($1,$2,$3,$4,$5)',
    [studentId, consultantId, date, time, 'pending']
  );
}

async function listForStudent(studentId) {
  const res = await db.query(
    'SELECT ap.*, u.name as consultant_name FROM appointments ap JOIN consultants ct ON ct.id=ap.consultant_id JOIN users u ON u.id=ct.user_id WHERE ap.student_id=$1 ORDER BY ap.date DESC, ap.time DESC',
    [studentId]
  );
  return res.rows;
}

async function listForConsultant(consultantId) {
  const res = await db.query(
    'SELECT ap.*, u.name as student_name FROM appointments ap JOIN students s ON s.id=ap.student_id JOIN users u ON u.id=s.user_id WHERE ap.consultant_id=$1 ORDER BY ap.date DESC, ap.time DESC',
    [consultantId]
  );
  return res.rows;
}

async function updateStatusForConsultant(appointmentId, consultantId, status) {
  await db.query('UPDATE appointments SET status=$1 WHERE id=$2 AND consultant_id=$3', [status, appointmentId, consultantId]);
}

module.exports = {
  create,
  listForStudent,
  listForConsultant,
  updateStatusForConsultant
};


