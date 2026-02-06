const express = require('express');
const router = express.Router();
const products = require('../data/products');

// In-memory orders storage (use database in production)
let orders = [];
let orderIdCounter = 1;

// GET /api/orders - Get all orders
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            count: orders.length,
            data: orders,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/orders/:id - Get single order
router.get('/:id', (req, res) => {
    try {
        const order = orders.find(o => o.id === parseInt(req.params.id));

        if (!order) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        res.json({
            success: true,
            data: order,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/orders - Create new order
router.post('/', (req, res) => {
    try {
        const { customer, items, shippingAddress } = req.body;

        // Validation
        if (!customer || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Customer info and at least one item are required',
            });
        }

        // Validate customer info
        if (!customer.name || !customer.email) {
            return res.status(400).json({
                success: false,
                error: 'Customer name and email are required',
            });
        }

        // Calculate order totals
        let subtotal = 0;
        const orderItems = items.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) {
                throw new Error(`Product with ID ${item.productId} not found`);
            }

            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            return {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                total: itemTotal,
            };
        });

        // Calculate shipping (free over R$150)
        const shipping = subtotal >= 150 ? 0 : 15;
        const total = subtotal + shipping;

        const newOrder = {
            id: orderIdCounter++,
            orderNumber: `SE-${Date.now()}`,
            customer: {
                name: customer.name,
                email: customer.email,
                phone: customer.phone || null,
            },
            items: orderItems,
            shippingAddress: shippingAddress || null,
            subtotal,
            shipping,
            total,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        orders.push(newOrder);

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: newOrder,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT /api/orders/:id/status - Update order status
router.put('/:id/status', (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                error: `Status must be one of: ${validStatuses.join(', ')}`,
            });
        }

        const orderIndex = orders.findIndex(o => o.id === parseInt(req.params.id));

        if (orderIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }

        orders[orderIndex].status = status;
        orders[orderIndex].updatedAt = new Date();

        res.json({
            success: true,
            message: 'Order status updated',
            data: orders[orderIndex],
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
