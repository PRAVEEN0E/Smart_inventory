const express = require('express');
const stockController = require('../controllers/stockController');
const { authMiddleware, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// Protected routes
router.put('/update/:id', authMiddleware, adminOnly, stockController.updateStock);

// Public routes (for monitoring)
router.get('/low', stockController.getLowStockProducts);
router.get('/:id', stockController.getStockStatus);

module.exports = router;
