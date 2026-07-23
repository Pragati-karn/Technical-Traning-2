# 🛒 FreshCart - Full Stack Online Grocery Delivery System (MERN)

A modern, high-performance, and responsive **Online Grocery Delivery Web Application** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) styled with **Tailwind CSS**. 

Designed with inspiration from top Indian quick-commerce platforms like **Blinkit**, **Zepto**, and **Instamart** with Indian Rupee (₹) currency, Indian GST-compliant invoices (GSTIN & 5% GST tax split), 6-digit Indian PIN code delivery checks, 10-digit (+91) mobile verification, Indian address form validation, instant 10-minute delivery badges, wishlist management, order tracking, downloadable/printable invoices, and a powerful Admin Dashboard.

---

## 📁 Project Folder Structure

```
technical traning/
├── README.md                  # Complete Setup & Installation Guide
├── DOCUMENTATION.md           # ERD, DFDs, Flowcharts & Schemas
├── server/                    # Node.js + Express Backend
│   ├── config/                # Database Connection (MongoDB)
│   ├── controllers/           # Auth, Product, Category, Cart, Order, User & Report Controllers
│   ├── middleware/            # JWT Auth, Error Handling & File Upload Middlewares
│   ├── models/                # User, Category, Product, Cart, Order, Payment Models
│   ├── routes/                # Express API Routes & Seed Routes
│   ├── uploads/               # Local Uploaded Images Storage
│   ├── .env                   # Server Environment Variables
│   ├── .env.example           # Server Environment Variables Template
│   ├── package.json           # Backend Dependencies
│   ├── seed.js                # Database Seeder Script
│   └── server.js              # Express Entry Point
└── client/                    # React + Vite + Tailwind CSS Frontend
    ├── public/                # Favicon & Assets
    ├── src/
    │   ├── components/        # Navbar, Footer, ProductCard, CategoryBar, HeroBanner, AuthModal, InvoiceModal
    │   ├── context/           # AuthContext, CartContext, WishlistContext
    │   ├── pages/             # HomePage, ProductDetailsPage, CartPage, CheckoutPage, WishlistPage, OrderHistoryPage, OrderDetailsPage, ProfilePage, AdminDashboard
    │   ├── services/          # Axios API Interceptor
    │   ├── App.jsx            # React Router Setup
    │   ├── main.jsx           # React Entry Point
    │   └── index.css          # Tailwind CSS & Print Stylesheet
    ├── index.html             # Main HTML Page
    ├── package.json           # Frontend Dependencies
    ├── tailwind.config.js     # Tailwind Configuration
    └── vite.config.js         # Vite Configuration
```

---

## ✨ Features

### 👤 Customer Features
- **Authentication**: JWT Login & Registration with auto-token persistence.
- **Product Browsing & Search**: Search bar with real-time text query and category filtering pills.
- **Product Details**: Comprehensive view with unit measurement, pricing, stock count, and description.
- **Dynamic Cart**: Real-time quantity modifier (+/-), item removal, free shipping thresholds, and tax calculation.
- **Saved Wishlist**: Tap heart button to bookmark items.
- **Checkout & Address Management**: Enter delivery address with Cash on Delivery (COD) payment option.
- **Order Management & Tracking**: View order history with real-time status (`Pending`, `Processing`, `Out for Delivery`, `Delivered`, `Cancelled`).
- **Printable / Downloadable Invoice**: Professional itemized order receipt with tax, subtotal, and print command integration.
- **User Profile**: Update profile details, contact phone, and default delivery address.

### 🛡️ Admin Features
- **Admin Authentication**: Role-restricted admin portal access.
- **Analytics Overview**: Stat cards for total sales revenue, order counts, product inventory, customer count, and low-stock alerts.
- **Product Management (CRUD)**: Create, Edit, Delete products with custom pricing, discount prices, stock count, unit type, and featured flags.
- **Category Management (CRUD)**: Add, edit, delete grocery categories with icons/images.
- **Order Control**: View all customer orders and update status in real-time.
- **User Management**: View registered customer user accounts and manage roles.

---

## 🔑 Default Test Credentials

Use these seeded credentials for instant testing:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@grocery.com` | `adminpassword123` | Full Admin Dashboard & Inventory Control |
| **Customer** | `customer@grocery.com` | `customerpassword123` | Shopping, Checkout, Order History |

---

## ⚙️ Installation & Running Guide

### Step 1: Prerequisites
Ensure you have the following installed on your machine:
- **Node.js** (v18 or higher)
- **npm** (Node Package Manager)
- **MongoDB** (Running locally on `mongodb://127.0.0.1:27017/grocery_db` OR a MongoDB Atlas URI)

---

### Step 2: Install Backend Dependencies & Start Server

Open terminal and run:

```bash
# Navigate to server directory
cd server

# Install backend npm packages
npm install

# Seed the database with sample categories, products, and admin/customer accounts
npm run seed

# Start the Node.js Express backend server
npm run dev
```

The Express server will start running at **`http://localhost:5000`**.

---

### Step 3: Install Frontend Dependencies & Start React Client

Open a second terminal window and run:

```bash
# Navigate to client directory
cd client

# Install frontend npm packages
npm install

# Start Vite React development server
npm run dev
```

The React Client application will be live at **`http://localhost:3000`**.

---

## 🌐 Key API Endpoints Summary

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new customer |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token |
| `GET` | `/api/products` | Public | Fetch products with search, category, and sorting |
| `POST` | `/api/products` | Admin | Create a new product |
| `PUT` | `/api/products/:id` | Admin | Update product details |
| `DELETE` | `/api/products/:id` | Admin | Delete a product |
| `GET` | `/api/categories` | Public | Fetch all grocery categories |
| `POST` | `/api/orders` | Customer | Place a new order (COD) |
| `GET` | `/api/orders/myorders` | Customer | Get customer order history |
| `GET` | `/api/orders` | Admin | Get all store orders |
| `PUT` | `/api/orders/:id/status` | Admin | Update order status |
| `GET` | `/api/reports/summary` | Admin | Dashboard sales and inventory summary |
| `POST` | `/api/seed` | Public/Dev | Reset & seed database with initial demo data |

---

## 📄 Technical Diagrams & Schemas

Refer to [DOCUMENTATION.md](file:///c:/Users/PRAGATI/Desktop/technical%20traning/DOCUMENTATION.md) for:
- Entity-Relationship Diagram (ERD)
- Data Flow Diagrams (DFD Level 0 and DFD Level 1)
- Order Execution Flowchart
- Data Dictionary
- MongoDB Schemas
