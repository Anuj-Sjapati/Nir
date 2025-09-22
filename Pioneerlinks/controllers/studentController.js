// Student controller: dashboard, profile, documents, applications, payments, messaging
// Key rule: restrict all queries by the logged in student's user_id

const path = require('path');
const db = require('../config/db');
const studentRepo = require('../repositories/studentRepository');
const applicationRepo = require('../repositories/applicationRepository');
const paymentRepo = require('../repositories/paymentRepository');
const appointmentRepo = require('../repositories/appointmentRepository');
const messageRepo = require('../repositories/messageRepository');

async function getStudentByUserId(userId) {
  return await studentRepo.getByUserId(userId);
}

async function getStudentApplicationsWithBalances(studentId) {
  // Sum payments per application and compute remaining against course fees
  return await applicationRepo.listBalancesForStudent(studentId);
}

const studentController = {
  dashboard: async (req, res) => {
    try {
      const userId = req.session.user.id;
      const student = await getStudentByUserId(userId);
      const appBalances = await getStudentApplicationsWithBalances(student.id);
      const apps = await applicationRepo.listByStudentWithCourse(student.id);
      const payments = await paymentRepo.listForStudent(student.id);
      const appts = await appointmentRepo.listForStudent(student.id);
      const msgs = await messageRepo.listForUser(userId);
      res.render('students/dashboard', {
        title: 'Student Dashboard',
        apps,
        appBalances,
        payments,
        appts,
        messages: msgs,
        active: 'student-dashboard'
      });
    } catch (err) {
      console.error('Student dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  showProfile: async (req, res) => {
    try {
      const student = await getStudentByUserId(req.session.user.id);
      const docs = await studentRepo.listDocuments(student.id);
      res.render('students/profile', { title: 'My Profile', student, documents: docs, active: 'student-profile' });
    } catch (err) {
      console.error('Show profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  bookAppointment: async (req, res) => {
    try {
      res.render('students/book_appointment', { title: 'Book Appointment' });
    } catch (err) {
      console.error('Book appointment view error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateProfile: async (req, res) => {
    const { academic_history, qualifications, contact_info } = req.body;
    try {
      const student = await getStudentByUserId(req.session.user.id);
      await studentRepo.updateProfile(student.id, { academic_history, qualifications, contact_info });
      res.redirect('/students/profile');
    } catch (err) {
      console.error('Update profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  uploadDocument: async (req, res) => {
    try {
      const student = await getStudentByUserId(req.session.user.id);
      const type = req.body.type || '';
      const filename = path.basename(req.file.filename);
      await studentRepo.insertDocument(student.id, type, filename);
      res.redirect('/students/profile');
    } catch (err) {
      console.error('Upload document error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  createApplication: async (req, res) => {
    try {
      const { course_id, notes } = req.body;
      const student = await getStudentByUserId(req.session.user.id);
      await applicationRepo.create(student.id, course_id, 'Submitted', notes || '');
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create application error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  createPayment: async (req, res) => {
    try {
      const { application_id, amount } = req.body;
      const paymentAmount = Number(amount);
      if (!application_id || isNaN(paymentAmount) || paymentAmount <= 0) {
        return res.redirect('/students/dashboard');
      }
      const student = await getStudentByUserId(req.session.user.id);
      // Verify application belongs to this student and is at least Submitted
      const app = await applicationRepo.getWithFeesForStudent(application_id, student.id);
      if (!app) return res.redirect('/students/dashboard');
      if (app.status === 'Draft') return res.redirect('/students/dashboard');
      // Compute remaining
      const alreadyPaid = await paymentRepo.sumPaidForApplication(student.id, application_id);
      const remaining = Number(app.fees) - alreadyPaid;
      if (remaining <= 0) return res.redirect('/students/dashboard');
      if (paymentAmount > remaining) {
        // Cap to remaining
        return res.redirect('/students/dashboard');
      }
      await paymentRepo.insertUnpaid(student.id, application_id, paymentAmount);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Create payment error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  sendMessage: async (req, res) => {
    try {
      const { receiver_id, content } = req.body;
      const senderId = req.session.user.id;
      await messageRepo.insert(senderId, receiver_id, content);
      res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Send message error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = studentController;


