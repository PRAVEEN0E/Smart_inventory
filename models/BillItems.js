const db = require('../config/db');

class BillItems {
  // Create bill item
  static async create(billId, productId, quantity, price) {
    const [result] = await db.query(
      'INSERT INTO bill_items (bill_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [billId, productId, quantity, price]
    );
    return result.insertId;
  }

  // Get bill items by bill ID
  static async getByBillId(billId) {
    const [rows] = await db.query(
      'SELECT bi.*, p.name as product_name, p.category FROM bill_items bi JOIN products p ON bi.product_id = p.id WHERE bi.bill_id = ?',
      [billId]
    );
    return rows;
  }

  // Get all bill items
  static async getAll() {
    const [rows] = await db.query(
      'SELECT bi.*, p.name as product_name FROM bill_items bi JOIN products p ON bi.product_id = p.id'
    );
    return rows;
  }

  // Update bill item
  static async update(billItemId, quantity, price) {
    const [result] = await db.query(
      'UPDATE bill_items SET quantity = ?, price = ? WHERE id = ?',
      [quantity, price, billItemId]
    );
    return result.affectedRows > 0;
  }

  // Delete bill item
  static async delete(billItemId) {
    const [result] = await db.query('DELETE FROM bill_items WHERE id = ?', [billItemId]);
    return result.affectedRows > 0;
  }

  // Get total items in bill
  static async getTotalItems(billId) {
    const [rows] = await db.query(
      'SELECT SUM(quantity) as total_items FROM bill_items WHERE bill_id = ?',
      [billId]
    );
    return rows[0].total_items || 0;
  }
}

module.exports = BillItems;
