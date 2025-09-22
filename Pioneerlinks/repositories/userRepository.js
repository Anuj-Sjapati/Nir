// User repository: encapsulates all user-related database operations
const db = require('../config/db');

async function getByEmailAuth(email) {
  const res = await db.query('SELECT id, name, email, password, role, created_at FROM users WHERE email=$1', [email]);
  return res.rows[0] || null;
}

async function getByEmail(email) {
  const res = await db.query('SELECT id, name, email, role, created_at FROM users WHERE email=$1', [email]);
  return res.rows[0] || null;
}

async function getById(id) {
  const res = await db.query('SELECT id, name, email, role, created_at FROM users WHERE id=$1', [id]);
  return res.rows[0] || null;
}

async function listUsers() {
  const res = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY id ASC');
  return res.rows;
}

async function createUser({ name, email, passwordHash, role }) {
  const res = await db.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role, created_at',
    [name, email, passwordHash, role]
  );
  return res.rows[0];
}

async function updateRole(id, role) {
  await db.query('UPDATE users SET role=$1 WHERE id=$2', [role, id]);
}

module.exports = {
  getByEmailAuth,
  getByEmail,
  getById,
  listUsers,
  createUser,
  updateRole
};


