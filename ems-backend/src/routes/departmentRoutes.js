const express = require('express');
const { createDepartment, getDepartments } = require('../controllers/departmentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, authorize('SUPER_ADMIN', 'HR'), createDepartment);
router.get('/', protect, getDepartments);

module.exports = router;