const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/workouts', require('./src/routes/workouts'));
app.use('/api/nutrition', require('./src/routes/nutrition'));
app.use('/api/progress', require('./src/routes/progress'));
app.use('/api/bookings', require('./src/routes/bookings'));
app.use('/api/trainers', require('./src/routes/trainers'));
app.use('/api/admin', require('./src/routes/admin'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'FitForge API Running' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 FitForge Server running on port ${PORT}`));
