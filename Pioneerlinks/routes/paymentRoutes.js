const express = require('express');
const router = express.Router();

const { ensureAuthenticated, permitRoles } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

router.use(ensureAuthenticated, permitRoles('student'));

router.post('/', paymentController.create);

module.exports = router;



