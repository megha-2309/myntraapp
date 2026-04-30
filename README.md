# Myntra Clone - Full Stack Marketplace

A production-ready e-commerce platform replicating the core features of Myntra. This project features a robust multi-role system (Admin, Seller, User), real-time dashboards, and seamless payment integration.

![Project Preview](https://img.shields.io/badge/Status-Development-orange?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![UI](https://img.shields.io/badge/UI-Shadcn--Tailwind-red?style=for-the-badge)

## 🚀 Key Features

### 🛒 User Marketplace
- **Category-based Browsing**: Men, Women, Kids, and Home collections.
- **Product Discovery**: Detailed product views with high-quality images.
- **Shopping Pipeline**: Smooth Cart and Wishlist functionality.
- **Secure Checkout**: Integrated checkout process with order history.

### 📊 Admin Panel `/admin`
- **User Management**: Monitor and manage all user and seller accounts.
- **Category Control**: Dynamic CRUD operations for categories and subcategories.
- **Package Management**: Configure and update seller subscription packages.
- **Statistics**: Real-time business metrics and data visualizations.

### 🏪 Seller Dashboard
- **Advertisement Posting**: Direct interface for sellers to promote products.
- **Listing Management**: Tools for sellers to manage their product offerings.
- **Package Selection**: Choice of Starter, Growth, or Pro subscription tiers.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas with Mongoose.
- **Payments**: Razorpay Integration.
- **State Management**: React Query (TanStack Query).
- **Authentication**: JWT & Bcrypt encryption.

---

## 🏗️ Project Structure

```text
├── server.js                 # Express Backend Server
├── src/
│   ├── api/                  # API Routes & Mongoose Models
│   ├── pages/                # Marketplace & Dashboard Pages
│   ├── hooks/                # Data Fetching Hooks (Admin/User)
│   ├── components/           # Reusable UI Components
│   └── lib/                  # Shared Utilities (Axios config)
├── public/                   # Static Assets & Image Uploads
└── vite.config.ts            # Vite & Proxy Configuration
```

---

## 🚦 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root:
```env
Mongodb_uri=mongodb+srv://...your_connection_string...
PORT=7001
JWT_SECRET=your_jwt_secret
```

### 3. Seed Database (Required for first run)
Populate the database with initial categories, packages, and test accounts:
```bash
npm run seed
```

### 4. Run Development Server
```bash
npm run dev
```

- **Frontend**: [http://localhost:5000](http://localhost:5000)
- **Backend**: [http://localhost:7001](http://localhost:7001)

---

## 🔑 Test Credentials

Use these accounts to explore the platform after seeding:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@vibrantkids.com` | `admin123` |
| **Seller** | `rahul@seller.com` | `seller123` |
| **Seller** | `priya@seller.com` | `seller123` |

---

## 📜 Available Scripts

- `npm run dev` - concurrent frontend & backend.
- `npm run server` - backend only.
- `npm run client` - frontend only.
- `npm run seed` - data initialization.
- `npm run build` - production build.
