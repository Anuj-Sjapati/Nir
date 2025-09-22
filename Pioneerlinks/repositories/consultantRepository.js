// Consultant repository: consultant profiles
const db = require('../config/db');

async function getByUserId(userId) {
  const res = await db.query('SELECT * FROM consultants WHERE user_id=$1', [userId]);
  return res.rows[0] || null;
}

async function createProfile(userId, expertise = '', availability = '', bio = '') {
  await db.query('INSERT INTO consultants (user_id, expertise, availability, bio) VALUES ($1,$2,$3,$4)', [
    userId,
    expertise,
    availability,
    bio
  ]);
}

async function updateProfile(consultantId, { expertise, availability, bio }) {
  await db.query('UPDATE consultants SET expertise=$1, availability=$2, bio=$3 WHERE id=$4', [
    expertise,
    availability,
    bio,
    consultantId
  ]);
}

module.exports = {
  getByUserId,
  createProfile,
  updateProfile
};


