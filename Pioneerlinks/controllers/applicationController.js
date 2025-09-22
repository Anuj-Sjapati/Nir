// Applications: allows creating applications; admin updates status via admin routes
const db = require('../config/db');
const studentRepo = require('../repositories/studentRepository');
const applicationRepo = require('../repositories/applicationRepository');

async function getStudentByUserId(userId) {
  return await studentRepo.getByUserId(userId);
}

const applicationController = {
  create: async (req, res) => {
    const { course_id, notes } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await applicationRepo.create(student.id, course_id, 'Submitted', notes || '');
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Application create error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = applicationController;


