const Bill = require('../models/Bill');
const BillItems = require('../models/BillItems');
const Product = require('../models/Product');

// Create bill
exports.createBill = async (req, res) => {
  try {
    const { items, discount = 0 } = req.body;
    const userId = req.user.userId;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required and must not be empty' });
    }

    let subtotal = 0;
    const billItemsData = [];

    // Validate and calculate subtotal
    for (const item of items) {
      const product = await Product.getById(item.productId);

      if (!product) {
        return res.status(404).json({ error: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          error: `Insufficient stock for product: ${product.name}. Available: ${product.stock}`,
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      billItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Calculate GST (18% default)
    const gst = subtotal * 0.18;
    const totalAmount = subtotal + gst - discount;

    // Create bill
    const billId = await Bill.create(userId, totalAmount, gst, discount);

    // Create bill items and update stock
    for (const billItem of billItemsData) {
      await BillItems.create(billId, billItem.productId, billItem.quantity, billItem.price);

      // Reduce stock
      await Product.updateStock(billItem.productId, -billItem.quantity);
    }

    res.status(201).json({
      success: true,
      message: 'Bill created successfully',
      billId,
      subtotal: subtotal.toFixed(2),
      gst: gst.toFixed(2),
      discount: discount.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      itemsCount: items.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get bill by ID
exports.getBillById = async (req, res) => {
  try {
    const { id } = req.params;

    const bill = await Bill.getById(id);
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    const billItems = await BillItems.getByBillId(id);
    const totalItems = await BillItems.getTotalItems(id);

    res.status(200).json({
      success: true,
      bill,
      items: billItems,
      totalItems,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get bills by user
exports.getBillsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const bills = await Bill.getByUserId(userId);

    if (bills.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        message: 'No bills found for this user',
        bills: [],
      });
    }

    res.status(200).json({
      success: true,
      count: bills.length,
      bills,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all bills
exports.getAllBills = async (req, res) => {
  try {
    const bills = await Bill.getAll();

    res.status(200).json({
      success: true,
      count: bills.length,
      bills,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get invoice (Bill + Items for PDF generation)
exports.getInvoice = async (req, res) => {
  try {
    const { billId } = req.params;

    const bill = await Bill.getById(billId);
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    const billItems = await BillItems.getByBillId(billId);
    const totalItems = await BillItems.getTotalItems(billId);

    const invoice = {
      billNumber: bill.id,
      generatedBy: null, // Fetch user name separately if needed
      date: bill.created_at,
      items: billItems,
      subtotal: (bill.total_amount - bill.gst + bill.discount).toFixed(2),
      gst: bill.gst.toFixed(2),
      discount: bill.discount.toFixed(2),
      totalAmount: bill.total_amount.toFixed(2),
      totalItems,
    };

    res.status(200).json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
