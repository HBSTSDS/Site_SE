require('dotenv/config');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const productsRouter = require('./routes/products');
const collectionsRouter = require('./routes/collections');
const ordersRouter = require('./routes/orders');
const trackingRouter = require('./routes/tracking');
const adminRouter = require('./routes/admin');

app.use('/api/products', productsRouter);
app.use('/api/collections', collectionsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/auth', require('./routes/auth'));
app.use('/api/track', trackingRouter);
app.use('/api/admin', adminRouter);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Algo deu errado!',
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📦 API endpoints:`);
    console.log(`   GET  /api/products`);
    console.log(`   GET  /api/products/:id`);
    console.log(`   GET  /api/products/types`);
    console.log(`   GET  /api/collections`);
    console.log(`   GET  /api/collections/:slug`);
    console.log(`   POST /api/orders`);
});
