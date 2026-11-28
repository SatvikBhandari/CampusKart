const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required');
}

const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');
const chatRoutes = require('./routes/chatRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const setupSocket = require('./socket/socketHandler');

const app = express();
const server = http.createServer(app);

const FRONTEND_URL =
  process.env.FRONTEND_URL || 'http://localhost:5173';

// Socket.IO configuration
const io = new Server(server, {
  cors: {
    origin: FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Attach Socket.IO to Express
app.set('io', io);

// Middleware
app.use(cors({
  origin: FRONTEND_URL
}));

app.use(express.json());

app.use('/uploads', express.static(
  path.join(__dirname, 'uploads')
));

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'CampusKart Backend is running'
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/purchases', purchaseRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/reviews', reviewRoutes);

// Setup Socket.IO
setupSocket(io);

// MongoDB configuration
const dbUri = process.env.MONGODB_URI;
const PORT = process.env.PORT || 5000;

if (!dbUri) {
  throw new Error('MONGODB_URI is required');
}

// Connect to MongoDB and start server
mongoose.connect(dbUri)
  .then(() => {
    console.log('MongoDB Connected Successfully');

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.name);
    process.exit(1);
  });