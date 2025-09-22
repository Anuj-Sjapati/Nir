const express = require('express');
const router = express.Router();

const { ensureAuthenticated } = require('../middleware/auth');
const messageController = require('../controllers/messageController');

router.use(ensureAuthenticated);

router.post('/', messageController.send);

module.exports = router;



