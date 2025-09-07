const express = require('express');
const router = express.Router();

const { ensureAuthenticated } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

router.use(ensureAuthenticated);

router.post('/', paymentController.create);

module.exports = router;


