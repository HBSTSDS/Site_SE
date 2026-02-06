const express = require('express');
const router = express.Router();
const products = require('../data/products');
const { productTypes } = require('../data/collections');

// GET /api/products - Lista todos os produtos com filtros
router.get('/', (req, res) => {
    let filteredProducts = [...products];

    // Filtro por coleção
    const { collection, type, featured, sort, limit, search } = req.query;

    if (collection) {
        filteredProducts = filteredProducts.filter(p => p.collection === collection);
    }

    // Filtro por tipo de produto
    if (type) {
        filteredProducts = filteredProducts.filter(p => p.productType === type);
    }

    // Filtro por destaque
    if (featured === 'true') {
        filteredProducts = filteredProducts.filter(p => p.featured);
    }

    // Busca por nome
    if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower) ||
            p.collectionName.toLowerCase().includes(searchLower)
        );
    }

    // Ordenação
    if (sort) {
        switch (sort) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
                filteredProducts.sort((a, b) => b.id - a.id);
                break;
        }
    }

    // Limite
    if (limit) {
        filteredProducts = filteredProducts.slice(0, parseInt(limit));
    }

    // Retornar dados simplificados para listagem
    const responseData = filteredProducts.map(p => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        collection: p.collection,
        collectionName: p.collectionName,
        productType: p.productType,
        productTypeName: p.productTypeName,
        price: p.priceRetail || p.price, // fallback
        priceRetail: p.priceRetail || p.price,
        priceWholesale: p.priceWholesale || p.price,
        images: p.images,
        featured: p.featured,
    }));

    res.json({
        success: true,
        count: responseData.length,
        data: responseData,
    });
});

// GET /api/products/types - Lista tipos de produtos
router.get('/types', (req, res) => {
    const typesWithCount = productTypes.map(type => {
        const productCount = products.filter(p => p.productType === type.slug).length;
        return { ...type, productCount };
    });

    res.json({
        success: true,
        data: typesWithCount,
    });
});

// GET /api/products/:id - Detalhes de um produto
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return res.status(404).json({
            success: false,
            error: 'Produto não encontrado',
        });
    }

    // Produtos relacionados (mesma coleção, exceto este)
    const relatedProducts = products
        .filter(p => p.collection === product.collection && p.id !== product.id)
        .slice(0, 4)
        .map(p => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            price: p.price,
            images: p.images,
        }));

    res.json({
        success: true,
        data: {
            ...product,
            relatedProducts,
        },
    });
});

module.exports = router;
