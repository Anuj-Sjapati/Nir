const express = require('express');
const router = express.Router();

const { ensureAuthenticated, permitRoles } = require('../middleware/auth');
const consultantController = require('../controllers/consultantController');

router.use(ensureAuthenticated, permitRoles('consultant'));

router.get('/dashboard', consultantController.dashboard);
router.get('/profile', consultantController.showProfile);
router.post('/profile', consultantController.updateProfile);
router.post('/appointments/:id/status', consultantController.updateAppointmentStatus);
router.post('/messages', consultantController.sendMessage);

module.exports = router;


