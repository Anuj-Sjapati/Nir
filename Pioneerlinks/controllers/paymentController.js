// Payments: students record payments, admin can update status
const db = require('../config/db');

async function getStudentByUserId(userId) {
  const res = await db.query('SELECT * FROM students WHERE user_id=$1', [userId]);
  return res.rows[0];
}

const paymentController = {
  create: async (req, res) => {
    const { amount } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await db.query('INSERT INTO payments (student_id, amount, status) VALUES ($1,$2,$3)', [
        student.id,
        Number(amount),
        'Unpaid'
      ]);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Payment create error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = paymentController;


