const fs = require('fs');

const csvPath = 'c:\\Users\\m2flex\\Desktop\\SouvenirEditions\\produtos_fix_30-01-2026-13-27-54.csv';
const content = fs.readFileSync(csvPath, 'utf8');
const lines = content.split('\n').filter(line => line.trim());

// Skip header
const data = lines.slice(1).map(line => {
    // Basic CSV parse (careful with quotes)
    const matches = line.match(/(".*?"|[^,]+)/g);
    if (!matches) return null;

    const id = parseInt(matches[0]);
    const name = matches[1].replace(/"/g, '');
    const sku = matches[2];
    const priceRetail = parseFloat(matches[6]);
    const costPrice = parseFloat(matches[7]);

    return { id, name, sku, priceRetail, costPrice };
}).filter(p => p);

const existingProducts = require('./backend/data/products.js');
const collections = require('./backend/data/collections.js');

const finalProducts = data.map(csvP => {
    const existing = existingProducts.find(p => p.id === csvP.id);

    // Calculate wholesale if not existing
    const priceWholesale = existing?.priceWholesale || Math.round(csvP.costPrice * 1.35);

    return {
        id: csvP.id,
        name: csvP.name,
        slug: existing?.slug || csvP.name.toLowerCase().replace(/ /g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, ""),
        sku: csvP.sku,
        collection: existing?.collection || 'cristo-redentor',
        collectionName: existing?.collectionName || 'Cristo Redentor',
        productType: existing?.productType || 'posters',
        productTypeName: existing?.productTypeName || 'Posters',
        priceRetail: csvP.priceRetail,
        priceWholesale: priceWholesale,
        costPrice: csvP.costPrice,
        description: existing?.description || `Produto exclusivo: ${csvP.name}`,
        details: existing?.details || ['Design exclusivo'],
        images: existing?.images || ['/produto-teste.jpg'],
        stock: existing?.stock || 30,
        featured: existing?.featured || false,
    };
});

// Sort by ID
finalProducts.sort((a, b) => a.id - b.id);

const fileContent = `// Produtos Souvenir Editions - Sincronizados com CSV
const products = ${JSON.stringify(finalProducts, null, 4)};

module.exports = products;
`;

fs.writeFileSync('c:\\Users\\m2flex\\Desktop\\SouvenirEditions\\backend\\data\\products.js', fileContent);
console.log('✅ products.js updated successfully!');
