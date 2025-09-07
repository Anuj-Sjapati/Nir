// Consultant controller: dashboard, profile, appointments, messaging
const db = require('../config/db');

async function getConsultantByUserId(userId) {
  const res = await db.query('SELECT * FROM consultants WHERE user_id=$1', [userId]);
  return res.rows[0];
}

const consultantController = {
  dashboard: async (req, res) => {
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      const appts = await db.query(
        'SELECT ap.*, u.name as student_name FROM appointments ap JOIN students s ON s.id=ap.student_id JOIN users u ON u.id=s.user_id WHERE ap.consultant_id=$1 ORDER BY ap.date DESC, ap.time DESC',
        [consultant.id]
      );
      const assigned = await db.query(
        'SELECT s.*, u.name as student_name FROM students s JOIN users u ON u.id=s.user_id ORDER BY s.id ASC LIMIT 20'
      );
      const msgs = await db.query(
        'SELECT m.*, s.name as sender_name, r.name as receiver_name FROM messages m JOIN users s ON s.id=m.sender_id JOIN users r ON r.id=m.receiver_id WHERE m.sender_id=$1 OR m.receiver_id=$1 ORDER BY m.timestamp DESC',
        [req.session.user.id]
      );
      res.render('consultants/dashboard', {
        title: 'Consultant Dashboard',
        appts: appts.rows,
        assigned: assigned.rows,
        messages: msgs.rows
      });
    } catch (err) {
      console.error('Consultant dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  showProfile: async (req, res) => {
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      res.render('consultants/profile', { title: 'My Profile', consultant });
    } catch (err) {
      console.error('Consultant profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateProfile: async (req, res) => {
    const { expertise, availability, bio } = req.body;
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      await db.query('UPDATE consultants SET expertise=$1, availability=$2, bio=$3 WHERE id=$4', [
        expertise,
        availability,
        bio,
        consultant.id
      ]);
      res.redirect('/consultants/profile');
    } catch (err) {
      console.error('Update consultant profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateAppointmentStatus: async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // confirmed, cancelled, rescheduled
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      await db.query('UPDATE appointments SET status=$1 WHERE id=$2 AND consultant_id=$3', [
        status,
        id,
        consultant.id
      ]);
      res.redirect('/consultants/dashboard');
    } catch (err) {
      console.error('Update appointment status error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  sendMessage: async (req, res) => {
    try {
      const { receiver_id, content } = req.body;
      const senderId = req.session.user.id;
      await db.query('INSERT INTO messages (sender_id, receiver_id, content) VALUES ($1,$2,$3)', [
        senderId,
        receiver_id,
        content
      ]);
      res.redirect('/consultants/dashboard');
    } catch (err) {
      console.error('Consultant send message error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = consultantController;


