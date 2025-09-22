// Courses: simple list view joining institutions
const courseRepo = require('../repositories/courseRepository');

const courseController = {
  index: async (req, res) => {
    try {
      const courses = await courseRepo.listWithInstitution();
      res.render('courses/index', { title: 'Courses', courses, active: 'courses' });
    } catch (err) {
      console.error('Courses index error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = courseController;


