// Applications: allows creating applications; admin updates status via admin routes
const db = require('../config/db');

async function getStudentByUserId(userId) {
  const res = await db.query('SELECT * FROM students WHERE user_id=$1', [userId]);
  return res.rows[0];
}

const applicationController = {
  create: async (req, res) => {
    const { course_id, notes } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await db.query('INSERT INTO applications (student_id, course_id, status, notes) VALUES ($1,$2,$3,$4)', [
        student.id,
        course_id,
        'Submitted',
        notes || ''
      ]);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Application create error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = applicationController;


