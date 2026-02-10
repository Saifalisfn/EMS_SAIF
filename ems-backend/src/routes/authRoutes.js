const express = require('express');
const { register, login, onboardEmployee, resetPassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/register', register); // Public only for first user
router.post('/login', login);
router.post('/onboard', protect, authorize('SUPER_ADMIN', 'HR'), onboardEmployee);
router.post('/reset-password', protect, resetPassword);

module.exports = router;