const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

const { ensureAuthenticated, permitRoles } = require('../middleware/auth');
const studentController = require('../controllers/studentController');

// Multer setup for document uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.use(ensureAuthenticated, permitRoles('student'));

router.get('/dashboard', studentController.dashboard);
router.get('/book', studentController.bookAppointment);
router.get('/profile', studentController.showProfile);
router.post('/profile', studentController.updateProfile);

router.post('/documents', upload.single('document'), studentController.uploadDocument);
router.post('/applications', studentController.createApplication);
router.post('/payments', studentController.createPayment);
router.post('/messages', studentController.sendMessage);

module.exports = router;


