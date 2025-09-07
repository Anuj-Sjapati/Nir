// Courses: simple list view joining institutions
const db = require('../config/db');

const courseController = {
  index: async (req, res) => {
    try {
      const rows = await db.query(
        'SELECT c.*, i.name AS institution_name FROM courses c JOIN institutions i ON i.id=c.institution_id ORDER BY c.id ASC'
      );
      res.render('courses/index', { title: 'Courses', courses: rows.rows });
    } catch (err) {
      console.error('Courses index error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = courseController;


