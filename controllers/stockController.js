const Product = require('../models/Product');

// Update product stock (Admin only)
exports.updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity === undefined) {
      return res.status(400).json({ error: 'Quantity is required' });
    }

    const product = await Product.getById(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const newStock = product.stock + parseInt(quantity);

    if (newStock < 0) {
      return res.status(400).json({ error: 'Cannot reduce stock below 0' });
    }

    await Product.updateStock(id, quantity);

    res.status(200).json({
      success: true,
      message: 'Stock updated successfully',
      productId: id,
      previousStock: product.stock,
      newStock,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get low stock products (stock < 10)
exports.getLowStockProducts = async (req, res) => {
  try {
    const lowStockProducts = await Product.getLowStock();

    res.status(200).json({
      success: true,
      count: lowStockProducts.length,
      alert: lowStockProducts.length > 0 ? '⚠️ Low stock alert!' : '✅ All products have good stock',
      products: lowStockProducts,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get product stock status
exports.getStockStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.getById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const status = product.stock < 10 ? 'Low' : product.stock < 50 ? 'Medium' : 'High';

    res.status(200).json({
      success: true,
      productId: id,
      productName: product.name,
      stock: product.stock,
      status,
      needsRestocking: product.stock < 10,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
