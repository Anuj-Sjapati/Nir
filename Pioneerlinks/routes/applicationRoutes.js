const express = require('express');
const router = express.Router();

const { ensureAuthenticated } = require('../middleware/auth');
const applicationController = require('../controllers/applicationController');

router.use(ensureAuthenticated);

router.post('/', applicationController.create);

module.exports = router;



