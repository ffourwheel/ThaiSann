# ThaiSann — E-Commerce Web Application (Hackathon Project)

**ThaiSann** is a full-stack e-commerce platform specializing in Thai silverware, textiles, and traditional accessories. The project features a complete shopping experience with a persistent backend database and an admin management system.

---

## 🚀 Features

- **User Authentication**: Register, Login, Logout (with session management).
- **Product Catalog**: Browse products by category (Silverware, Textile, Accessories) with filtering.
- **Shopping Cart**: Add items, adjust quantities, and calculate totals dynamically.
- **Checkout**: Place orders with customer details.
- **Admin Dashboard**:
    - **Unified Login**: Admins can log in via the main login page.
    - **Manage Products**: Add, Edit, Delete, Toggle visibility.
    - **View Orders**: Track customer orders and purchased items.
    - **Image Upload**: Upload product images directly to the server.
- **Persistent Database**: Data is saved to a local SQLite file (`data/thaisann.db`) and survives server restarts.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: SQLite (via `better-sqlite3`)
- **Authentication**: `bcryptjs` (Hashing), `express-session`
- **File Upload**: `multer`

---

## 📂 Project Structure

```bash
ThaiSann/
├── assets/                  # Static assets
│   ├── css/                 # Stylesheets (style.css, shop.css, etc.)
│   ├── js/                  # Client-side scripts (main.js, shop.js, etc.)
│   └── images/              # Images & Uploads
├── data/                    # Database storage (created on run)
│   └── thaisann.db          # SQLite Database file
├── node_modules/            # Dependencies
├── admin.html               # Admin Dashboard Page
├── checkout.html            # Checkout Page
├── index.html               # Home Page
├── login.html               # Login Page
├── product.html             # Product Details Page
├── register.html            # Registration Page
├── shop.html                # Main Shop Page
├── server.js                # Main Server Entry Point (API & DB Logic)
├── package.json             # Project Dependencies & Scripts
├── .gitignore               # Git Ignore Rules
└── README.md                # Project Documentation
```

---

## 📦 Installation & Setup

1.  **Clone/Download** this repository.
2.  **Open Terminal** in the project folder.
3.  **Install Dependencies**:
    ```bash
    npm install
    ```
4.  **Start the Server**:
    ```bash
    npm start
    ```
5.  **Access the Website**:
    - Open your browser and go to: [http://localhost:3000](http://localhost:3000)

---

## 🔐 Admin Access

You can log in as an Admin to manage products and view orders.

- **URL**: [http://localhost:3000/login.html](http://localhost:3000/login.html) (or click "Login" on the nav)
- **Email**: `admin@thaisann.com`
- **Password**: `ThaiSann01`

*Note: The system will automatically detect the admin account and redirect you to the Admin Dashboard (`admin.html`).*

---

## ⚠️ Troubleshooting

- **Database Errors**: If you encounter issues, try deleting the `data/thaisann.db` file and restarting the server. The system will automatically recreate it with fresh seed data.
- **Images Not Loading**: Ensure the `assets/images/uploads` folder exists (the server creates it automatically).
