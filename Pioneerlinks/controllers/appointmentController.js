// Appointments: students create appointments with consultants
const db = require('../config/db');
const studentRepo = require('../repositories/studentRepository');
const appointmentRepo = require('../repositories/appointmentRepository');

async function getStudentByUserId(userId) {
  return await studentRepo.getByUserId(userId);
}

const appointmentController = {
  create: async (req, res) => {
    const { consultant_id, date, time } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await appointmentRepo.create(student.id, consultant_id, date, time);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create appointment error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = appointmentController;


