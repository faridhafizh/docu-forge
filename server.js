require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');

// Route files
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const pdfRoutes = require('./src/routes/pdfRoutes');
const billingRoutes = require('./src/routes/billingRoutes');

const app = express();

// Connect to database only if not in test env
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

// Body parser
// Note: Billing webhook needs raw body, so we conditionally apply JSON parsing
app.use((req, res, next) => {
  if (req.originalUrl === '/billing/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

// Mount routers
app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/api/v1', pdfRoutes);
app.use('/billing', billingRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

// Export app for testing, don't listen if in test env
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}

module.exports = app;
