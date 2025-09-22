// Payments: students record payments, admin can update status
const db = require('../config/db');
const studentRepo = require('../repositories/studentRepository');
const applicationRepo = require('../repositories/applicationRepository');
const paymentRepo = require('../repositories/paymentRepository');

async function getStudentByUserId(userId) {
  return await studentRepo.getByUserId(userId);
}

const paymentController = {
  create: async (req, res) => {
    const { application_id, amount } = req.body;
    try {
      const paymentAmount = Number(amount);
      if (!application_id || isNaN(paymentAmount) || paymentAmount <= 0) {
        return res.redirect('/students/dashboard');
      }
      const student = await getStudentByUserId(req.session.user.id);
      const app = await applicationRepo.getWithFeesForStudent(application_id, student.id);
      if (!app) return res.redirect('/students/dashboard');
      if (app.status === 'Draft') return res.redirect('/students/dashboard');
      const alreadyPaid = await paymentRepo.sumPaidForApplication(student.id, application_id);
      const remaining = Number(app.fees) - alreadyPaid;
      if (remaining <= 0) return res.redirect('/students/dashboard');
      if (paymentAmount > remaining) return res.redirect('/students/dashboard');
      await paymentRepo.insertUnpaid(student.id, application_id, paymentAmount);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Payment create error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = paymentController;


