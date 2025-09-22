const express = require('express');
const router = express.Router();

const { ensureAuthenticated, permitRoles, ensureTestAdmin } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

router.use(ensureAuthenticated, permitRoles('admin'), ensureTestAdmin);

router.get('/dashboard', adminController.dashboard);
router.post('/users/:id/role', adminController.updateUserRole);
router.post('/applications/:id/status', adminController.updateApplicationStatus);
router.post('/payments/:id/status', adminController.updatePaymentStatus);

module.exports = router;


