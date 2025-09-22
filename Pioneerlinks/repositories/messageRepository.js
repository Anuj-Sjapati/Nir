// Message repository
const db = require('../config/db');

async function insert(senderId, receiverId, content) {
  await db.query('INSERT INTO messages (sender_id, receiver_id, content) VALUES ($1,$2,$3)', [
    senderId,
    receiverId,
    content
  ]);
}

async function listForUser(userId) {
  const res = await db.query(
    'SELECT m.*, s.name as sender_name, r.name as receiver_name FROM messages m JOIN users s ON s.id=m.sender_id JOIN users r ON r.id=m.receiver_id WHERE m.sender_id=$1 OR m.receiver_id=$1 ORDER BY m.timestamp DESC',
    [userId]
  );
  return res.rows;
}

module.exports = { insert, listForUser };


