// Student controller: dashboard, profile, documents, applications, payments, messaging
// Key rule: restrict all queries by the logged in student's user_id

const path = require('path');
const db = require('../config/db');

async function getStudentByUserId(userId) {
  const res = await db.query('SELECT * FROM students WHERE user_id=$1', [userId]);
  return res.rows[0];
}

const studentController = {
  dashboard: async (req, res) => {
    try {
      const userId = req.session.user.id;
      const student = await getStudentByUserId(userId);
      const apps = await db.query(
        'SELECT a.*, c.name as course_name FROM applications a JOIN courses c ON c.id=a.course_id WHERE a.student_id=$1 ORDER BY a.id DESC',
        [student.id]
      );
      const appts = await db.query(
        'SELECT ap.*, u.name as consultant_name FROM appointments ap JOIN consultants ct ON ct.id=ap.consultant_id JOIN users u ON u.id=ct.user_id WHERE ap.student_id=$1 ORDER BY ap.date DESC, ap.time DESC',
        [student.id]
      );
      const msgs = await db.query(
        'SELECT m.*, s.name as sender_name, r.name as receiver_name FROM messages m JOIN users s ON s.id=m.sender_id JOIN users r ON r.id=m.receiver_id WHERE m.sender_id=$1 OR m.receiver_id=$1 ORDER BY m.timestamp DESC',
        [userId]
      );
      res.render('students/dashboard', {
        title: 'Student Dashboard',
        apps: apps.rows,
        appts: appts.rows,
        messages: msgs.rows
      });
    } catch (err) {
      console.error('Student dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  showProfile: async (req, res) => {
    try {
      const student = await getStudentByUserId(req.session.user.id);
      const docs = await db.query('SELECT * FROM documents WHERE student_id=$1 ORDER BY uploaded_at DESC', [student.id]);
      res.render('students/profile', { title: 'My Profile', student, documents: docs.rows });
    } catch (err) {
      console.error('Show profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  bookAppointment: async (req, res) => {
    try {
      res.render('students/book_appointment', { title: 'Book Appointment' });
    } catch (err) {
      console.error('Book appointment view error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateProfile: async (req, res) => {
    const { academic_history, qualifications, contact_info } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await db.query(
        'UPDATE students SET academic_history=$1, qualifications=$2, contact_info=$3 WHERE id=$4',
        [academic_history, qualifications, contact_info, student.id]
      );
      res.redirect('/students/profile');
    } catch (err) {
      console.error('Update profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  uploadDocument: async (req, res) => {
    try {
      const student = await getStudentByUserId(req.session.user.id);
      const type = req.body.type || '';
      const filename = path.basename(req.file.filename);
      await db.query('INSERT INTO documents (student_id, type, filename) VALUES ($1,$2,$3)', [
        student.id,
        type,
        filename
      ]);
      res.redirect('/students/profile');
    } catch (err) {
      console.error('Upload document error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  createApplication: async (req, res) => {
    try {
      const { course_id, notes } = req.body;
      const student = await getStudentByUserId(req.session.user.id);
      await db.query('INSERT INTO applications (student_id, course_id, status, notes) VALUES ($1,$2,$3,$4)', [
        student.id,
        course_id,
        'Submitted',
        notes || ''
      ]);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create application error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  createPayment: async (req, res) => {
    try {
      const { amount } = req.body;
      const student = await getStudentByUserId(req.session.user.id);
      await db.query('INSERT INTO payments (student_id, amount, status) VALUES ($1,$2,$3)', [
        student.id,
        Number(amount),
        'Unpaid'
      ]);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create payment error', err);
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
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Send message error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = studentController;


