const express = require('express');
const billingController = require('../controllers/billingController');
const { authMiddleware, staffOrAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Protected routes
router.post('/create', authMiddleware, staffOrAdmin, billingController.createBill);
router.get('/:id', authMiddleware, billingController.getBillById);
router.get('/user/:userId', authMiddleware, billingController.getBillsByUser);
router.get('/', authMiddleware, billingController.getAllBills);

// Invoice route
router.get('/invoice/:billId', authMiddleware, billingController.getInvoice);

module.exports = router;
