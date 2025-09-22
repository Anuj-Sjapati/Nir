// Admin controller: dashboard overview and management updates
const userRepo = require('../repositories/userRepository');
const applicationRepo = require('../repositories/applicationRepository');
const paymentRepo = require('../repositories/paymentRepository');
const db = require('../config/db');

const adminController = {
  dashboard: async (req, res) => {
    try {
      const users = await userRepo.listUsers();
      const apps = await applicationRepo.listAdminApplications();
      const pays = await paymentRepo.listForAdmin();
      res.render('admin/dashboard', { title: 'Admin Dashboard', users, applications: apps, payments: pays, active: 'admin-dashboard' });
    } catch (err) {
      console.error('Admin dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateUserRole: async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    try {
      const testAdminEmail = process.env.TEST_ADMIN_EMAIL || 'admin@pl.com';
      // Prevent changing any admin except the test admin itself, and prevent assigning admin to others unless caller is test admin (already enforced by route middleware)
      const t = await userRepo.getById(id);
      if (!t) return res.redirect('/admin/dashboard');
      if (t.role === 'admin' && t.email !== testAdminEmail) {
        // Disallow demoting or changing non-test-admin admins
        return res.redirect('/admin/dashboard');
      }
      if (role === 'admin' && t.email !== testAdminEmail) {
        // Disallow promoting anyone to admin except the test admin
        return res.redirect('/admin/dashboard');
      }
      await userRepo.updateRole(id, role);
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
      await applicationRepo.updateStatus(id, status);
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
      await paymentRepo.updateStatus(id, status);
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Update payment status error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = adminController;


