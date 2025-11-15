const express = require('express');
const authController = require('../controllers/authController');
const { authMiddleware, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/register', adminOnly, authController.register);
router.post('/login', authController.login);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.get('/users', authMiddleware, adminOnly, authController.getAllUsers);
router.put('/users/:id', authMiddleware, adminOnly, authController.updateUser);
router.delete('/users/:id', authMiddleware, adminOnly, authController.deleteUser);

module.exports = router;
