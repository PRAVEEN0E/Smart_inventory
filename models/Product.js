const db = require('../config/db');

class Product {
  // Create new product
  static async create(name, category, price, stock, description) {
    const [result] = await db.query(
      'INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)',
      [name, category, price, stock, description]
    );
    return result.insertId;
  }

  // Get all products
  static async getAll() {
    const [rows] = await db.query(
      'SELECT * FROM products ORDER BY created_at DESC'
    );
    return rows;
  }

  // Get product by ID
  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0] || null;
  }

  // Search products by name or category
  static async search(searchTerm) {
    const [rows] = await db.query(
      'SELECT * FROM products WHERE name LIKE ? OR category LIKE ? ORDER BY created_at DESC',
      [`%${searchTerm}%`, `%${searchTerm}%`]
    );
    return rows;
  }

  // Update product
  static async update(id, name, category, price, stock, description) {
    const [result] = await db.query(
      'UPDATE products SET name = ?, category = ?, price = ?, stock = ?, description = ? WHERE id = ?',
      [name, category, price, stock, description, id]
    );
    return result.affectedRows > 0;
  }

  // Delete product
  static async delete(id) {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  // Get low stock products (stock < 10)
  static async getLowStock() {
    const [rows] = await db.query(
      'SELECT * FROM products WHERE stock < 10 ORDER BY stock ASC'
    );
    return rows;
  }

  // Update stock
  static async updateStock(id, quantity) {
    const [result] = await db.query(
      'UPDATE products SET stock = stock + ? WHERE id = ?',
      [quantity, id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Product;
