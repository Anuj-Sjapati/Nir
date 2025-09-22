// Consultant controller: dashboard, profile, appointments, messaging
const db = require('../config/db');
const consultantRepo = require('../repositories/consultantRepository');
const appointmentRepo = require('../repositories/appointmentRepository');
const studentRepo = require('../repositories/studentRepository');
const messageRepo = require('../repositories/messageRepository');

async function getConsultantByUserId(userId) {
  return await consultantRepo.getByUserId(userId);
}

const consultantController = {
  dashboard: async (req, res) => {
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      const appts = await appointmentRepo.listForConsultant(consultant.id);
      const assigned = await studentRepo.listWithUser(20);
      const msgs = await messageRepo.listForUser(req.session.user.id);
      res.render('consultants/dashboard', {
        title: 'Consultant Dashboard',
        appts,
        assigned,
        messages: msgs,
        active: 'consultant-dashboard'
      });
    } catch (err) {
      console.error('Consultant dashboard error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  showProfile: async (req, res) => {
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      res.render('consultants/profile', { title: 'My Profile', consultant, active: 'consultant-profile' });
    } catch (err) {
      console.error('Consultant profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateProfile: async (req, res) => {
    const { expertise, availability, bio } = req.body;
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      await consultantRepo.updateProfile(consultant.id, { expertise, availability, bio });
      res.redirect('/consultants/profile');
    } catch (err) {
      console.error('Update consultant profile error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  updateAppointmentStatus: async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // confirmed, cancelled, rescheduled
    try {
      const consultant = await getConsultantByUserId(req.session.user.id);
      await appointmentRepo.updateStatusForConsultant(id, consultant.id, status);
      res.redirect('/consultants/dashboard');
    } catch (err) {
      console.error('Update appointment status error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  },

  sendMessage: async (req, res) => {
    try {
      const { receiver_id, content } = req.body;
      const senderId = req.session.user.id;
      await messageRepo.insert(senderId, receiver_id, content);
      res.redirect('/consultants/dashboard');
    } catch (err) {
      console.error('Consultant send message error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = consultantController;


