// Application repository: student course applications and aggregates
const db = require('../config/db');

async function create(studentId, courseId, status, notes = '') {
  await db.query('INSERT INTO applications (student_id, course_id, status, notes) VALUES ($1,$2,$3,$4)', [
    studentId,
    courseId,
    status,
    notes || ''
  ]);
}

async function listByStudentWithCourse(studentId) {
  const res = await db.query(
    'SELECT a.*, c.name as course_name FROM applications a JOIN courses c ON c.id=a.course_id WHERE a.student_id=$1 ORDER BY a.id DESC',
    [studentId]
  );
  return res.rows;
}

async function listBalancesForStudent(studentId) {
  const res = await db.query(
    `SELECT a.id as application_id, a.status, c.name as course_name, c.fees::numeric(12,2) as course_fees,
            COALESCE(SUM(CASE WHEN p.status='Paid' THEN p.amount ELSE 0 END), 0)::numeric(12,2) as paid_amount
     FROM applications a
     JOIN courses c ON c.id=a.course_id
     LEFT JOIN payments p ON p.application_id=a.id
     WHERE a.student_id=$1
     GROUP BY a.id, a.status, c.name, c.fees
     ORDER BY a.id DESC`,
    [studentId]
  );
  return res.rows.map(r => ({
    application_id: r.application_id,
    status: r.status,
    course_name: r.course_name,
    course_fees: Number(r.course_fees),
    paid_amount: Number(r.paid_amount),
    remaining_amount: Number(r.course_fees) - Number(r.paid_amount)
  }));
}

async function getWithFeesForStudent(applicationId, studentId) {
  const res = await db.query(
    `SELECT a.id, a.status, c.fees::numeric(12,2) as fees
     FROM applications a JOIN courses c ON c.id=a.course_id
     WHERE a.id=$1 AND a.student_id=$2`,
    [applicationId, studentId]
  );
  return res.rows[0] || null;
}

async function listAdminApplications() {
  const res = await db.query(
    'SELECT a.*, u.name as student_name, c.name as course_name FROM applications a JOIN students s ON s.id=a.student_id JOIN users u ON u.id=s.user_id JOIN courses c ON c.id=a.course_id ORDER BY a.id DESC'
  );
  return res.rows;
}

async function updateStatus(id, status) {
  await db.query('UPDATE applications SET status=$1 WHERE id=$2', [status, id]);
}

module.exports = {
  create,
  listByStudentWithCourse,
  listBalancesForStudent,
  getWithFeesForStudent,
  listAdminApplications,
  updateStatus
};


