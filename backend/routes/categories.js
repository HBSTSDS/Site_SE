const express = require('express');
const router = express.Router();
const categories = require('../data/categories');

// GET /api/categories - Get all categories
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            count: categories.length,
            data: categories,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/categories/:slug - Get single category
router.get('/:slug', (req, res) => {
    try {
        const category = categories.find(c => c.slug === req.params.slug);

        if (!category) {
            return res.status(404).json({
                success: false,
                error: 'Category not found'
            });
        }

        res.json({
            success: true,
            data: category,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
