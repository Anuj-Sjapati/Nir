// Student repository: student profiles, documents, and listings
const db = require('../config/db');

async function getByUserId(userId) {
  const res = await db.query('SELECT * FROM students WHERE user_id=$1', [userId]);
  return res.rows[0] || null;
}

async function createProfile(userId, academic = '', qualifications = '', contact = '') {
  await db.query('INSERT INTO students (user_id, academic_history, qualifications, contact_info) VALUES ($1,$2,$3,$4)', [
    userId,
    academic,
    qualifications,
    contact
  ]);
}

async function updateProfile(studentId, { academic_history, qualifications, contact_info }) {
  await db.query('UPDATE students SET academic_history=$1, qualifications=$2, contact_info=$3 WHERE id=$4', [
    academic_history,
    qualifications,
    contact_info,
    studentId
  ]);
}

async function listWithUser(limit = 20) {
  const res = await db.query(
    'SELECT s.*, u.name as student_name FROM students s JOIN users u ON u.id=s.user_id ORDER BY s.id ASC LIMIT $1',
    [limit]
  );
  return res.rows;
}

async function listDocuments(studentId) {
  const res = await db.query('SELECT * FROM documents WHERE student_id=$1 ORDER BY uploaded_at DESC', [studentId]);
  return res.rows;
}

async function insertDocument(studentId, type, filename) {
  await db.query('INSERT INTO documents (student_id, type, filename) VALUES ($1,$2,$3)', [studentId, type, filename]);
}

module.exports = {
  getByUserId,
  createProfile,
  updateProfile,
  listWithUser,
  listDocuments,
  insertDocument
};


