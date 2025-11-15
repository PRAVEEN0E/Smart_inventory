-- Create Database
CREATE DATABASE IF NOT EXISTS smart_inventory;
USE smart_inventory;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'staff') DEFAULT 'staff',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_stock (stock)
);

-- Bills Table
CREATE TABLE IF NOT EXISTS bills (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  gst DECIMAL(10, 2) NOT NULL,
  discount DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at)
);

-- Bill Items Table
CREATE TABLE IF NOT EXISTS bill_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  bill_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bill_id) REFERENCES bills(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_bill_id (bill_id),
  INDEX idx_product_id (product_id)
);

-- Sample Data
-- Admin User (password: admin123)
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@inventory.com', '$2a$10$9Y7N7T5D8J3K5L2M9V7B7eP5R3T8N1K2C5V8X1Y2Z3A4B5C6D7E8F9G0', 'admin');

-- Sample Products
INSERT INTO products (name, category, price, stock, description) VALUES
('Laptop Dell XPS 13', 'Electronics', 79999.99, 5, 'High-performance ultrabook'),
('iPhone 15 Pro', 'Electronics', 99999.99, 8, 'Latest Apple smartphone'),
('Samsung 55" 4K TV', 'Electronics', 45999.99, 3, 'Ultra HD television'),
('Sony Headphones WH-1000', 'Audio', 24999.99, 15, 'Wireless noise-canceling headphones'),
('Office Chair', 'Furniture', 8999.99, 20, 'Ergonomic office chair'),
('Standing Desk', 'Furniture', 15999.99, 7, 'Height-adjustable desk'),
('Wireless Mouse', 'Accessories', 1299.99, 50, 'USB wireless mouse'),
('USB-C Cable', 'Accessories', 499.99, 100, '2-meter charging cable');
