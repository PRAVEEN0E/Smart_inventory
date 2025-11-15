# 📦 Smart Inventory Management System

A professional, full-featured inventory management system built with Node.js, Express, and MySQL. Designed for businesses to manage products, stock, billing, and user authentication.

## ✨ Features

### 🔐 Authentication & Authorization
- User registration (admin-only)
- JWT-based login
- Role-based access control (Admin / Staff)
- Secure password encryption with bcrypt
- Token expiry management (7 days default)

### 📦 Product Management
- Add, update, and delete products (admin-only)
- View all products with detailed information
- Search products by name or category
- Track product pricing and descriptions

### 📉 Stock Management
- Automatic stock reduction on sales
- Prevent negative stock
- Low stock alerts (< 10 units)
- Manual stock updates for admin
- Stock status monitoring

### 🧾 Billing System
- Create bills with multiple items
- Automatic GST calculation (18% default)
- Apply discounts
- Track subtotal, GST, and final amount
- Automatic stock updates on billing
- Bill retrieval by ID or user

### 📄 Invoice Management
- Generate invoices in JSON format
- Fetch complete bill with items
- Ready for PDF generation on frontend

### ⚙️ Professional Middleware
- JWT authentication middleware
- Error handling and logging
- Request validation
- CORS support

## 📁 Project Structure

```
smart-inventory/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env                       # Environment variables
├── database.sql              # MySQL schema & sample data
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Auth logic
│   ├── productController.js  # Product logic
│   ├── billingController.js  # Billing logic
│   └── stockController.js    # Stock logic
├── routes/
│   ├── authRoutes.js         # Auth endpoints
│   ├── productRoutes.js      # Product endpoints
│   ├── billingRoutes.js      # Billing endpoints
│   └── stockRoutes.js        # Stock endpoints
├── middleware/
│   ├── authMiddleware.js     # JWT verification
│   └── errorHandler.js       # Error handling
├── models/
│   ├── User.js               # User model
│   ├── Product.js            # Product model
│   ├── Bill.js               # Bill model
│   └── BillItems.js          # Bill items model
└── utils/
    └── generateToken.js      # JWT token generation
```

## 🗄️ Database Schema

### Users Table
| Column | Type | Details |
|--------|------|---------|
| id | INT PK AI | Unique user ID |
| name | VARCHAR(100) | User full name |
| email | VARCHAR(150) | Unique email |
| password | VARCHAR(255) | Hashed password |
| role | ENUM | admin / staff |
| created_at | TIMESTAMP | Auto timestamp |

### Products Table
| Column | Type | Details |
|--------|------|---------|
| id | INT PK AI | Product ID |
| name | VARCHAR(200) | Product name |
| category | VARCHAR(100) | Category |
| price | DECIMAL | Product price |
| stock | INT | Quantity in stock |
| description | TEXT | Product info |
| created_at | TIMESTAMP | Auto timestamp |

### Bills Table
| Column | Type | Details |
|--------|------|---------|
| id | INT PK AI | Bill number |
| user_id | INT FK | Who generated bill |
| total_amount | DECIMAL | Final amount |
| gst | DECIMAL | Tax (18% default) |
| discount | DECIMAL | Optional discount |
| created_at | TIMESTAMP | Auto timestamp |

### BillItems Table
| Column | Type | Details |
|--------|------|---------|
| id | INT PK AI | Unique item row |
| bill_id | INT FK | Links to bill |
| product_id | INT FK | Which product |
| quantity | INT | Qty sold |
| price | DECIMAL | Price at sale |

## 🚀 Installation

### Prerequisites
- Node.js (v14+)
- MySQL (v8.0+)
- npm or yarn

### Setup Steps

1. **Clone/Extract the project**
   ```bash
   cd smart-inventory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create MySQL database**
   - Open MySQL client
   - Run the `database.sql` file to create tables and sample data:
   ```bash
   mysql -u root -p < database.sql
   ```

4. **Configure environment variables**
   - Edit `.env` file with your database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=smart_inventory
   PORT=5000
   JWT_SECRET=your-secret-key-change-in-production
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | Admin | Register new user |
| POST | `/auth/login` | No | User login |
| GET | `/auth/me` | Yes | Get current user |
| GET | `/auth/users` | Admin | Get all users |
| PUT | `/auth/users/:id` | Admin | Update user |
| DELETE | `/auth/users/:id` | Admin | Delete user |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/products` | No | Get all products |
| GET | `/products/:id` | No | Get product by ID |
| GET | `/products/search?query=name` | No | Search products |
| POST | `/products` | Admin | Create product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |

### Stock Management
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/stock/:id` | No | Get stock status |
| GET | `/stock/low` | No | Get low stock alerts |
| PUT | `/stock/update/:id` | Admin | Update stock |

### Billing
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/billing/create` | Staff/Admin | Create bill |
| GET | `/billing/:id` | Yes | Get bill by ID |
| GET | `/billing/user/:userId` | Yes | Get user's bills |
| GET | `/billing` | Yes | Get all bills |
| GET | `/billing/invoice/:billId` | Yes | Get invoice |

## 📋 Example API Requests

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@inventory.com",
    "password": "admin123"
  }'
```

### Create Product
```bash
curl -X POST http://localhost:5000/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Samsung Phone",
    "category": "Electronics",
    "price": 45999.99,
    "stock": 10,
    "description": "Latest Samsung flagship"
  }'
```

### Create Bill
```bash
curl -X POST http://localhost:5000/billing/create \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"productId": 1, "quantity": 2},
      {"productId": 5, "quantity": 1}
    ],
    "discount": 500
  }'
```

## 🔒 Security Features

- ✅ JWT token-based authentication
- ✅ Bcrypt password hashing
- ✅ Role-based access control
- ✅ SQL injection prevention (parameterized queries)
- ✅ Error handling without exposing sensitive data
- ✅ CORS protection
- ✅ Request validation

## 📊 Sample Credentials

After running `database.sql`, you can login with:
- **Email**: admin@inventory.com
- **Password**: admin123

## 🛠️ Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT + bcrypt
- **Body Parser**: body-parser
- **CORS**: cors
- **Environment**: dotenv

## 📝 Environment Variables

```env
DB_HOST          # MySQL host (default: localhost)
DB_USER          # MySQL user (default: root)
DB_PASSWORD      # MySQL password
DB_NAME          # Database name (default: smart_inventory)
PORT             # Server port (default: 5000)
JWT_SECRET       # JWT signing secret
JWT_EXPIRES_IN   # Token expiry (default: 7d)
NODE_ENV         # Environment (development/production)
```

## 🚨 Error Handling

All errors are caught and returned in JSON format:
```json
{
  "error": "Error message",
  "timestamp": "2025-11-15T12:00:00.000Z"
}
```

## 📈 Future Enhancements

- [ ] Advanced filtering and pagination
- [ ] Analytics and reports
- [ ] Email notifications
- [ ] Multi-location support
- [ ] Supplier management
- [ ] Purchase orders
- [ ] Barcode scanning
- [ ] Mobile app integration

## 📄 License

MIT License - Feel free to use this project

## 👤 Author

Your Name

---

**Made with ❤️ for inventory management**
