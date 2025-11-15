const db = require('../config/db');

class Bill {
  // Create new bill
  static async create(userId, totalAmount, gst, discount = 0) {
    const [result] = await db.query(
      'INSERT INTO bills (user_id, total_amount, gst, discount) VALUES (?, ?, ?, ?)',
      [userId, totalAmount, gst, discount]
    );
    return result.insertId;
  }

  // Get bill by ID
  static async getById(billId) {
    const [rows] = await db.query('SELECT * FROM bills WHERE id = ?', [billId]);
    return rows[0] || null;
  }

  // Get bills by user ID
  static async getByUserId(userId) {
    const [rows] = await db.query(
      'SELECT * FROM bills WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  // Get all bills
  static async getAll() {
    const [rows] = await db.query(
      'SELECT b.*, u.name as user_name FROM bills b JOIN users u ON b.user_id = u.id ORDER BY b.created_at DESC'
    );
    return rows;
  }

  // Update bill
  static async update(billId, totalAmount, gst, discount) {
    const [result] = await db.query(
      'UPDATE bills SET total_amount = ?, gst = ?, discount = ? WHERE id = ?',
      [totalAmount, gst, discount, billId]
    );
    return result.affectedRows > 0;
  }

  // Delete bill
  static async delete(billId) {
    const [result] = await db.query('DELETE FROM bills WHERE id = ?', [billId]);
    return result.affectedRows > 0;
  }
}

module.exports = Bill;
