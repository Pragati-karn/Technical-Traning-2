# System Documentation & Architectural Blueprint
## MERN Online Grocery Delivery System (FreshCart India)

---

## 1. Project Introduction

The **MERN Online Grocery Delivery System (FreshCart India)** is an enterprise-grade full-stack e-commerce web application tailored specifically for the Indian online grocery delivery market. Built on the modern **MERN stack** (MongoDB, Express.js, React.js, Node.js), FreshCart provides an ultra-fast 10-15 minute grocery shopping experience for household essentials, farm-fresh produce, dairy products, bakery items, and snacks.

Localized for India, FreshCart natively supports **Indian Rupee (₹)** currency formatting, Indian GST tax calculations (CGST 2.5% + SGST 2.5%), Indian PIN Code location delivery checks, and structured Indian delivery addresses encompassing House/Flat numbers, Landmarks, Districts, States, and Union Territories.

---

## 2. System Objectives

1. **Ultra-Fast Doorstep Grocery Delivery**: Enable consumers in Indian cities to browse, select, and order daily essential groceries within minutes.
2. **Indian Market Localization**: Fully adapt currency (₹), regional state choices, 6-digit PIN code validation, 10-digit mobile verification (+91 starting 6-9), and compliant GST tax invoices.
3. **Comprehensive Catalog Management**: Provide store admins with real-time control over products, discount pricing, stock inventory warnings, categories, and customer orders.
4. **Seamless Shopping Journey**: Offer an intuitive user interface with quick cart modifications, wishlist saving, instant multi-filter search, and Cash on Delivery (COD) / UPI payment modes.
5. **Real-time Order Execution & Invoicing**: Track order states (Pending -> Processing -> Out for Delivery -> Delivered -> Cancelled) and generate print-ready Indian GST-compliant invoices.

---

## 3. Core Modules

| Module Name | Description & Primary Function |
| :--- | :--- |
| **1. Customer Module** | User registration, authentication, profile management, Indian address saving (+91 mobile, 6-digit PIN code), wishlist management, and order history tracking. |
| **2. Product & Category Catalog Module** | Category browsing, keyword search, discount badge calculation, stock status indicators, and product detail viewing. |
| **3. Cart & Checkout Module** | Real-time cart synchronization, quantity adjustments, tax calculation (5% GST), delivery charge thresholds (free delivery above ₹500), and Indian address form validation. |
| **4. Payment Module** | Multi-option payment processing supporting Cash on Delivery (COD), UPI (Google Pay, PhonePe, Paytm), and digital payment receipts. |
| **5. Order Processing Module** | Order creation, automated stock reduction upon order placement, stock restoration upon cancellation, live status tracking, and printable GST tax invoice generation. |
| **6. Delivery Management Module** | Real-time order dispatch assignment, delivery status transition updates, and doorstep delivery confirmation. |
| **7. Admin Control & Analytics Module** | High-level dashboard showcasing total revenue (₹), order counts, customer lists, low-stock inventory alerts, category CRUD, and order status controls. |

---

## 4. User Personas & Roles

### A. Customer
- Browse grocery categories and search for items.
- Save items to personal Wishlist.
- Add products to Cart and modify item quantities.
- Complete Checkout by entering a valid Indian delivery address (House No, Street, Landmark, District, State, 6-digit PIN Code) and 10-digit (+91) mobile number.
- Select Cash on Delivery or UPI payment method.
- View order history and print/download GST invoices.

### B. Admin
- Monitor store overview: total revenue (₹), total orders, total customers, low-stock warnings (&le; 5 units).
- Create, Edit, and Delete products, set INR prices, discount prices, stock levels, packaging units, and featured status.
- Manage grocery categories with custom icons and descriptions.
- Review all customer orders and transition live delivery status (`Pending` &rarr; `Processing` &rarr; `Out for Delivery` &rarr; `Delivered` / `Cancelled`).
- Manage user accounts and review customer details.

### C. Delivery Person
- Receive assigned orders for 10-15 minute delivery window.
- View customer address (House No, Street, Landmark, PIN code) and contact mobile number (+91).
- Collect Cash on Delivery (COD) payment upon physical delivery.
- Mark delivery as complete (`Delivered`), triggering automatic payment settlement (`Completed`).

---

## 5. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : "places (1:N)"
    CUSTOMER ||--o{ CART : "owns (1:1)"
    CUSTOMER ||--o{ PAYMENT : "initiates (1:N)"
    ADMIN ||--o{ PRODUCT : "manages (1:N)"
    ADMIN ||--o{ CATEGORY : "manages (1:N)"
    CATEGORY ||--o{ PRODUCT : "contains (1:N)"
    CART ||--|{ CART_ITEM : "holds (1:N)"
    PRODUCT ||--o{ CART_ITEM : "referenced_in (1:N)"
    ORDER ||--|{ ORDER_ITEM : "contains (1:N)"
    PRODUCT ||--o{ ORDER_ITEM : "ordered_as (1:N)"
    ORDER ||--|| PAYMENT : "settled_via (1:1)"
    ORDER ||--|| DELIVERY : "fulfilled_by (1:1)"
    DELIVERY_PERSON ||--o{ DELIVERY : "executes (1:N)"

    CUSTOMER {
        string _id PK
        string name
        string email
        string password
        string role "customer"
        string phone "+91 10 digits"
        object address "Indian Address Schema"
        array wishlist "Refs to Product"
    }

    ADMIN {
        string _id PK
        string name
        string email
        string password
        string role "admin"
        string phone
    }

    PRODUCT {
        string _id PK
        string name
        string slug
        string description
        number price "in INR (₹)"
        number discountPrice "in INR (₹)"
        string category FK "Ref Category"
        number stock
        string unit "e.g. 1 kg, 500 g, 1 Liter"
        string image
        boolean isFeatured
        number rating
    }

    CATEGORY {
        string _id PK
        string name
        string slug
        string image
        string description
    }

    CART {
        string _id PK
        string user FK "Ref User"
        array items "Array of {product, quantity, price}"
        number totalAmount "in INR (₹)"
    }

    ORDER {
        string _id PK
        string user FK "Ref User"
        array orderItems
        object shippingAddress "fullName, mobile, houseNo, street, landmark, city, district, state, pinCode, country"
        string paymentMethod "COD | UPI"
        number itemsPrice "in INR (₹)"
        number taxPrice "5% GST in INR (₹)"
        number shippingPrice "in INR (₹)"
        number totalPrice "in INR (₹)"
        string orderStatus "Pending|Processing|Out for Delivery|Delivered|Cancelled"
        boolean isPaid
        boolean isDelivered
    }

    PAYMENT {
        string _id PK
        string order FK "Ref Order"
        string user FK "Ref User"
        string paymentMethod "Cash on Delivery | UPI | Card"
        string paymentStatus "Pending | Completed | Failed"
        string transactionId "COD-xxx | UPI-xxx"
        number amount "in INR (₹)"
    }

    DELIVERY {
        string _id PK
        string order FK "Ref Order"
        string deliveryPerson FK "Ref User"
        string status "Assigned | Picked Up | Out for Delivery | Delivered"
        string deliveryTime "10-15 Mins"
    }
```

---

## 6. Data Flow Diagrams (DFD)

### A. DFD Level 0 (Context Diagram)

```mermaid
graph TD
    Customer([Customer]) <-->|Search Items, Cart Actions, Enter Indian Address, Choose COD/UPI| System[[Online Grocery Delivery System]]
    Admin([Admin User]) <-->|Manage Catalog, Update Stock, Change Order Status, View Reports| System
    DeliveryPerson([Delivery Person]) <-->|Receive Order Location, Collect Cash, Mark Delivered| System
    System <-->|Read / Write Customer, Product, Order & Payment Records| MongoDB[(MongoDB Database)]
```

### B. DFD Level 1

```mermaid
graph TD
    Customer([Customer]) -->|1. Credentials| P1[1.0 User Authentication]
    P1 <-->|Read / Write User Credentials & Profile| D2[(D2 Users)]
    P1 -->|Auth Token & Profile| Customer

    Customer -->|2. Search & Category Filter| P2[2.0 Product Management]
    Admin([Admin]) -->|CRUD Products & Categories| P2
    P2 <-->|Read / Write Products & Categories| D1[(D1 Products)]
    P2 -->|Product List & Details| Customer

    Customer -->|3. Add / Remove Items| P3[3.0 Cart Management]
    P3 <-->|Update Cart Items & Totals| D3[(D3 Cart)]
    P3 -->|Cart Summary| Customer

    Customer -->|4. Checkout & Address Validation| P4[4.0 Order Processing]
    P4 -->|Fetch Cart Items| D3
    P4 -->|Validate Indian PIN Code & Mobile| D2
    P4 -->|Create Order Record & Deduct Stock| D4[(D4 Orders)]
    P4 -->|Update Stock| D1
    P4 -->|Generate Tax Invoice| Customer

    Customer -->|5. Pay via COD / UPI| P5[5.0 Payment Processing]
    P5 <-->|Store Payment Transaction| D5[(D5 Payments)]
    P5 -->|Update Order Payment Status| D4

    Admin -->|6. Assign Delivery / Update Status| P6[6.0 Delivery Management]
    DeliveryPerson([Delivery Agent]) <-->|Accept & Complete Delivery| P6
    P6 <-->|Store Delivery Assignment & Status| D6[(D6 Delivery)]
    P6 -->|Notify Order Delivered| D4
```

---

## 7. Data Dictionary

### D1: Products Store (`products`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key, Auto-generated | Unique identifier for product record |
| `name` | String | Required, Trimmed | Name of the grocery item |
| `slug` | String | Lowercase | URL-friendly name slug |
| `description` | String | Required | Product description & details |
| `price` | Number | Required, Min 0 | Base product price in INR (₹) |
| `discountPrice` | Number | Default 0 | Discounted price in INR (₹) |
| `category` | ObjectId | Foreign Key (Ref `Category`) | Category reference ID |
| `stock` | Number | Required, Min 0 | Inventory quantity available |
| `unit` | String | Default `1 unit` | Unit measure (e.g. `1 kg`, `500 g`, `1 Liter`, `Pack of 12`) |
| `image` | String | Required | Image URL |
| `isFeatured` | Boolean | Default `false` | Highlighted on homepage hero section |
| `rating` | Number | Default 4.5 | Average customer rating |

### D2: Users Store (`users`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Unique user account ID |
| `name` | String | Required | Customer or admin full name |
| `email` | String | Required, Unique, Lowercase | Login email address |
| `password` | String | Required, Min length 6 | Bcrypt password hash |
| `role` | String | Enum (`customer`, `admin`) | Role permissions level |
| `phone` | String | Optional | 10-digit Indian mobile number (+91) |
| `address.fullName` | String | Optional | Recipient full name |
| `address.mobile` | String | Optional, 10 digits | Recipient 10-digit mobile number |
| `address.houseNo` | String | Optional | House No. / Flat No. |
| `address.street` | String | Optional | Street / Area / Locality |
| `address.landmark` | String | Optional | Landmark |
| `address.city` | String | Optional | City |
| `address.district` | String | Optional | District |
| `address.state` | String | Optional | State / Union Territory |
| `address.pinCode` | String | Optional, 6 digits | 6-digit Indian PIN Code |
| `address.country` | String | Default `India` | Country |
| `wishlist` | Array | Array of ObjectIds (Ref `Product`)| Saved wishlist product IDs |

### D3: Cart Store (`carts`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Cart document identifier |
| `user` | ObjectId | Foreign Key (Ref `User`) | Cart owner user ID |
| `items` | Array | Array of Cart Items | List of items `{product, quantity, price}` |
| `totalAmount` | Number | Required, Default 0 | Cart total in INR (₹) |

### D4: Orders Store (`orders`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Unique Order ID |
| `user` | ObjectId | Foreign Key (Ref `User`) | Customer user ID |
| `orderItems` | Array | Required | Embedded order items array `{product, name, qty, price, image, unit}` |
| `shippingAddress.fullName` | String | Required | Full Name |
| `shippingAddress.mobile` | String | Required, 10 digits (6-9) | Mobile Number (+91) |
| `shippingAddress.houseNo` | String | Required | House No. / Flat No. |
| `shippingAddress.street` | String | Required | Street / Area / Locality |
| `shippingAddress.landmark` | String | Optional | Landmark |
| `shippingAddress.city` | String | Required | City |
| `shippingAddress.district` | String | Required | District |
| `shippingAddress.state` | String | Required | State / Union Territory |
| `shippingAddress.pinCode` | String | Required, 6 digits | PIN Code |
| `shippingAddress.country` | String | Default `India` | Country |
| `paymentMethod` | String | Required | `Cash on Delivery` or `UPI / Net Banking` |
| `itemsPrice` | Number | Required | Subtotal of items in INR (₹) |
| `taxPrice` | Number | Required | 5% GST in INR (₹) |
| `shippingPrice` | Number | Required | Delivery fee in INR (₹) |
| `totalPrice` | Number | Required | Grand Total in INR (₹) |
| `orderStatus` | String | Enum (`Pending`, `Processing`, `Out for Delivery`, `Delivered`, `Cancelled`) | Live delivery status |
| `isPaid` | Boolean | Required, Default `false` | Payment status |

### D5: Payments Store (`payments`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Payment document ID |
| `order` | ObjectId | Foreign Key (Ref `Order`) | Associated order ID |
| `user` | ObjectId | Foreign Key (Ref `User`) | Payer user ID |
| `paymentMethod` | String | Required | `Cash on Delivery`, `UPI`, `Card`, `Razorpay` |
| `paymentStatus` | String | Enum (`Pending`, `Completed`, `Failed`, `Refunded`) | Settlement status |
| `transactionId` | String | Unique | Transaction reference ID |
| `amount` | Number | Required | Amount paid in INR (₹) |

### D6: Delivery Store (`deliveries`)
| Field Name | Data Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key | Delivery tracking ID |
| `order` | ObjectId | Foreign Key (Ref `Order`) | Target order ID |
| `deliveryPerson` | ObjectId | Foreign Key (Ref `User`) | Assigned delivery agent |
| `status` | String | Enum (`Assigned`, `Dispatched`, `Delivered`) | Live delivery agent state |
| `deliveryTime` | String | Default `10-15 Mins` | Estimated time window |

---

## 8. System Flowchart

```mermaid
flowchart TD
    A([Start: User Visits FreshCart]) --> B[Browse Products & Categories]
    B --> C{Search or Filter?}
    C -- Yes --> D[Filter Products by Query / Category]
    C -- No --> E[View All Products]
    D --> F[Add Item to Cart]
    E --> F[Add Item to Cart]
    F --> G[Update Quantities in Cart]
    G --> H{Proceed to Checkout}
    H --> I[Fill Indian Address Form]
    I --> J{Validate Indian Address}
    J -- Invalid Mobile / PIN --> K[Show Validation Error: 10 Digits / 6 Digits]
    K --> I
    J -- Valid Address --> L[Choose Payment Method: COD or UPI]
    L --> M{Payment Success / Selected?}
    M -- Yes --> N[Place Order & Deduct Product Stock]
    N --> O[Generate GST Invoice in INR ₹]
    O --> P[Display Order Details & Track 10-15 Min Delivery]
    P --> Q([End])
```

---

## 9. Hardware & Software Requirements

### A. Hardware Requirements

#### Development & Server Machine:
- **Processor**: Intel Core i5 / AMD Ryzen 5 or higher (Quad-Core 2.5 GHz+)
- **Memory (RAM)**: Minimum 8 GB (16 GB Recommended for running Node.js + React Vite + MongoDB concurrently)
- **Disk Storage**: 256 GB SSD or higher (Minimum 10 GB free space)
- **Network Interface**: 100 Mbps or higher active broadband Internet connection

#### User Client Device (Customer / Admin):
- **Device**: Desktop, Laptop, Tablet, or Smartphone (iOS / Android)
- **Display Resolution**: 360px width minimum (Responsive web layout)
- **Network**: 3G / 4G / 5G / Wi-Fi connection

---

### B. Software Requirements

#### Operating System:
- Windows 10 / 11, macOS 11+, or Linux (Ubuntu 20.04 LTS+)

#### Runtime & Backend Stack:
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Express.js**: v4.18.2
- **Mongoose ODM**: v8.0.0+

#### Database Engine:
- **MongoDB**: Community Server v6.0+ or MongoDB Atlas Cloud Cluster

#### Frontend Framework & Utilities:
- **React.js**: v18.2.0 (Vite build tool)
- **Tailwind CSS**: v3.4.0 (Custom styling system & responsive tokens)
- **Lucide React**: Vector icons library
- **Axios**: HTTP API client

#### Development Tools & Environments:
- **IDE**: Visual Studio Code
- **REST Client**: Postman or Insomnia for API testing
- **Browser**: Google Chrome v110+, Mozilla Firefox, Safari, or Microsoft Edge

---

## 10. Future Scope & Roadmap

1. **AI-Powered Recommendation Engine**: Integrate machine learning models (Collaborative Filtering & Content-Based Filtering) to suggest personalized grocery items based on seasonal weather, past purchase frequency, and household consumption habits.
2. **Voice Search & Regional Indian Language Support**: Implement Web Speech API for voice-activated grocery searching supporting Hindi, Tamil, Telugu, Kannada, Bengali, Marathi, and Gujarati.
3. **Native UPI Payment Gateway Integration**: Embed direct SDK integration with Razorpay / PhonePe Payment Gateway for auto-redirecting UPI intent links directly to GPay, PhonePe, and Paytm apps.
4. **Real-time GPS Delivery Agent Tracking**: Integrate Google Maps / MapmyIndia APIs to render live delivery driver locations on interactive maps with real-time ETA countdowns.
5. **Subscription & Recurring Pass Plans**: Allow customers to schedule recurring deliveries for daily essentials like Milk, Eggs, Bread, and Fresh Vegetables (Daily, Alternative Days, or Weekly Subscriptions).

---

## 11. System Advantages

1. **Native Indian Localization**: Native Indian Rupee (₹) currency handling, Indian GST tax invoices with CGST/SGST breakdowns, 6-digit PIN code delivery checks, and 10-digit (+91) mobile verification.
2. **Ultra-Fast Doorstep Experience**: Designed for quick-commerce 10-15 minute grocery fulfillment with clear item availability, live order status badges, and rapid checkout.
3. **Robust Stock Inventory Management**: Automated stock deduction upon order placement, stock restoration on order cancellation, and low-stock alerts (&le; 5 units) for store administrators.
4. **Printable GST Compliant Invoices**: Instant generation of official tax invoices ready for printing or downloading, adhering to Indian GST and FSSAI guidelines.
5. **Scalable MERN Stack Architecture**: Decoupled RESTful API backend and responsive Vite React frontend ensuring high performance, easy maintainability, and seamless cloud deployment.

---

## 12. Conclusion

The **MERN Online Grocery Delivery System (FreshCart India)** represents a fully localized, end-to-end quick-commerce solution crafted specifically for the Indian market. By combining modern MERN stack performance with Indian address structures, GST billing, and regional shopping features, FreshCart bridges the gap between local grocery commerce and digital convenience. The complete codebase, database schemas, API controllers, and frontend interface have been verified, documented, and prepared for production deployment.

