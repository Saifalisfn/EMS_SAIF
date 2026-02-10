const express = require('express');
const { punchIn, punchOut, getHistory } = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/punch-in', protect, punchIn);
router.post('/punch-out', protect, punchOut);
router.get('/', protect, getHistory);

module.exports = router;