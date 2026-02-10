const express = require('express');
const { getEmployees, getEmployeeById, updateEmployee } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, authorize('SUPER_ADMIN', 'HR'), getEmployees);
router.get('/:id', protect, authorize('SUPER_ADMIN', 'HR'), getEmployeeById);
router.put('/:id', protect, authorize('SUPER_ADMIN', 'HR'), updateEmployee);

module.exports = router;