// Appointments: students create appointments with consultants
const db = require('../config/db');

async function getStudentByUserId(userId) {
  const res = await db.query('SELECT * FROM students WHERE user_id=$1', [userId]);
  return res.rows[0];
}

const appointmentController = {
  create: async (req, res) => {
    const { consultant_id, date, time } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await db.query(
        'INSERT INTO appointments (student_id, consultant_id, date, time, status) VALUES ($1,$2,$3,$4,$5)',
        [student.id, consultant_id, date, time, 'pending']
      );
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create appointment error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = appointmentController;


