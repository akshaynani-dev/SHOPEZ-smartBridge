const express = require('express');
const { getAdminStats, getUsers, updateUserRole, getAllTransactions } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.use(authMiddleware, adminMiddleware);
router.get('/dashboard', getAdminStats);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.get('/transactions', getAllTransactions);

module.exports = router;
