const express = require('express');
const router = express.Router();
const { collections, productTypes } = require('../data/collections');
const products = require('../data/products');

// GET /api/collections - Lista todas as coleções
router.get('/', (req, res) => {
    // Calcular contagem de produtos por coleção
    const collectionsWithCount = collections.map(collection => {
        const productCount = products.filter(p => p.collection === collection.slug).length;
        return { ...collection, productCount };
    });

    res.json({
        success: true,
        data: collectionsWithCount,
    });
});

// GET /api/collections/:slug - Detalhes de uma coleção
router.get('/:slug', (req, res) => {
    const { slug } = req.params;
    const collection = collections.find(c => c.slug === slug);

    if (!collection) {
        return res.status(404).json({
            success: false,
            error: 'Coleção não encontrada',
        });
    }

    // Produtos desta coleção
    const collectionProducts = products.filter(p => p.collection === slug);

    res.json({
        success: true,
        data: {
            ...collection,
            productCount: collectionProducts.length,
            products: collectionProducts,
        },
    });
});

// GET /api/product-types - Lista tipos de produtos
router.get('/types/all', (req, res) => {
    // Calcular contagem de produtos por tipo
    const typesWithCount = productTypes.map(type => {
        const productCount = products.filter(p => p.productType === type.slug).length;
        return { ...type, productCount };
    });

    res.json({
        success: true,
        data: typesWithCount,
    });
});

module.exports = router;
