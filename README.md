# CampusKart 🎓🛒

CampusKart is a peer-to-peer campus marketplace designed for university students to buy, sell, and trade essentials easily, safely, and effortlessly.

Built with the **MERN Stack** (MongoDB, Express, React, Node.js) and real-time messaging powered by **Socket.IO**.

---

## 🚀 Key Features

- **University Authentication**: Secure signup restricted to official campus emails (`@thapar.edu`) with JWT and bcrypt password hashing.
- **Marketplace & Filters**: Browse listings with real-time text search, category filtering, condition selection, and sorting.
- **Multi-Buyer Negotiation & Real-Time Chat**:
  - Multiple interested buyers can negotiate with a seller simultaneously.
  - Isolated real-time messaging rooms using Socket.IO.
  - Atomic sale confirmation ensuring exactly one buyer can complete a purchase.
  - Ability for buyers or sellers to end negotiations gracefully.
- **Two-Sided Reputation & Ratings System**:
  - Independent **Seller Reputation** and **Buyer Reputation** metrics.
  - Displays collective metrics (average star rating, review count, completed transactions count).
  - Multi-criterion evaluation (communication, punctuality, respectfulness, item condition, etc.).
- **Hostel Mode**:
  - Prioritizes listings from the student's own hostel.
  - Smooth Night Mode dark theme toggle.
- **Profile & Listing Management**:
  - Edit student profile (name & hostel) with automatic synchronization of available listings.
  - Segmented listings tabs: **Available Listings** and **Sold Listings**.
  - Soft-delete with automatic negotiation cancellation and buyer notification.
- **Custom Branding**: Modern split-screen authentication UI and custom campus favicon & browser tab branding.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router v7, Axios, Socket.IO Client
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Socket.IO, Multer, JWT, Bcrypt
- **Styling**: Vanilla CSS with modern responsive design and light/dark theme support

---

## 🗄️ Database Architecture & Schema

The MongoDB database design is fully documented with an interactive Mermaid ER diagram and field dictionary in [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md).

- **`User`** (`backend/models/User.js`): Accounts, hostel mapping, independent buyer/seller ratings
- **`Listing`** (`backend/models/Listing.js`): Items, pricing, categories, condition, availability, soft-delete
- **`PurchaseRequest`** (`backend/models/PurchaseRequest.js`): Multi-buyer negotiation requests & sale state
- **`Conversation`** (`backend/models/Conversation.js`): 1-to-1 negotiation chat rooms & closure reasons
- **`Message`** (`backend/models/Message.js`): Real-time chat messages
- **`Review`** (`backend/models/Review.js`): Two-sided ratings with multi-criterion evaluation

---

## 📦 Project Structure

```text
marketplace/
├── backend/
│   ├── controllers/      # Route controllers (listingController.js)
│   ├── middleware/       # Auth & file upload middleware (authMiddleware.js)
│   ├── models/           # Mongoose schemas (User, Listing, PurchaseRequest, Conversation, Message, Review)
│   ├── routes/           # Express API endpoints (auth, listing, purchase, chat, review)
│   ├── socket/           # Socket.IO real-time chat handlers (socketHandler.js)
│   ├── uploads/          # User product image uploads
│   ├── .env.example      # Backend environment variables template
│   ├── server.js         # Backend server entry point
│   └── package.json
├── frontend/
│   ├── public/           # Static assets, logos & favicons
│   ├── src/
│   │   ├── components/   # Reusable UI components (Navbar, ReviewModal, ReputationBadge)
│   │   ├── context/      # AuthContext & HostelModeContext
│   │   ├── pages/        # Views (Marketplace, Profile, Login, Register, Chat, Listings, Purchases)
│   │   ├── config.js     # Centralized API, WebSocket & dynamic image URL resolution
│   │   ├── App.jsx       # App routing & providers
│   │   └── main.jsx
│   ├── .env.example      # Frontend environment variables template
│   ├── vercel.json       # SPA rewrite rules for client-side routing
│   ├── index.html
│   └── package.json
├── .gitignore
├── DATABASE_SCHEMA.md    # Detailed database documentation & ER diagram
└── README.md
```

---

## ⚡ Getting Started (Local Development)

### Prerequisites

- Node.js (v18 or higher)
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### 1. Clone the repository

```bash
git clone https://github.com/SatvikBhandari/CampusKart.git
cd CampusKart
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

Backend will run on `http://localhost:5000`.

### 3. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`.

---

## 🌐 Production Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a free **M0 Cluster** at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Set Network Access to allow `0.0.0.0/0` (access from anywhere).
3. Copy your connection string URI:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/campuskart?retryWrites=true&w=majority
   ```

### 2. Backend (Render)
1. Create a new **Web Service** on [render.com](https://render.com) connected to this repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install` and **Start Command** to `npm start`.
4. Add Environment Variables:
   - `MONGODB_URI`: `<Your MongoDB Atlas Connection String>`
   - `JWT_SECRET`: `<Your Secure Random Secret Key>`

### 3. Frontend (Vercel)
1. Import this repository on [vercel.com](https://vercel.com).
2. Select **Vite** preset and set **Root Directory** to `frontend`.
3. Add Environment Variable:
   - `VITE_API_URL`: `https://<your-render-service-name>.onrender.com` (no trailing slash).
4. Click **Deploy**. SPA routing rewrites are automatically handled via `frontend/vercel.json`.

---

## 📄 License

This project is licensed under the MIT License.
