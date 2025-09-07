// Admin controller: dashboard overview and management updates
const db = require('../config/db');

const adminController = {
  dashboard: async (req, res) => {
    try {
      const users = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY id ASC');
      const apps = await db.query(
        'SELECT a.*, u.name as student_name, c.name as course_name FROM applications a JOIN students s ON s.id=a.student_id JOIN users u ON u.id=s.user_id JOIN courses c ON c.id=a.course_id ORDER BY a.id DESC'
      );
      const pays = await db.query(
        'SELECT p.*, u.name as student_name FROM payments p JOIN students s ON s.id=p.student_id JOIN users u ON u.id=s.user_id ORDER BY p.created_at DESC'
      );
      res.render('admin/dashboard', { title: 'Admin Dashboard', users: users.rows, applications: apps.rows, payments: pays.rows });
    } catch (err) {
      console.error('Admin dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateUserRole: async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    try {
      await db.query('UPDATE users SET role=$1 WHERE id=$2', [role, id]);
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Update user role error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateApplicationStatus: async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // Draft, Submitted, Accepted, Rejected
    try {
      await db.query('UPDATE applications SET status=$1 WHERE id=$2', [status, id]);
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Update application status error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updatePaymentStatus: async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // Paid/Unpaid
    try {
      await db.query('UPDATE payments SET status=$1 WHERE id=$2', [status, id]);
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Update payment status error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = adminController;


