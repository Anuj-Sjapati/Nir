const express = require('express');
const router = express.Router();

const { ensureAuthenticated } = require('../middleware/auth');
const appointmentController = require('../controllers/appointmentController');

router.use(ensureAuthenticated);

// Students create appointments; consultants update via consultant routes
router.post('/', appointmentController.create);

module.exports = router;


