import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUserType } from '../../context/UserTypeContext';
import { productsAPI } from '../../services/api';
import './ProductGrid.css';

const ProductGrid = ({ collection = null, productType = null, featured = false, limit = null }: any) => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { getPrice, isWholesale } = useUserType();

  // Fallback sample products with wholesale/retail prices
  const sampleProducts = [
    { id: 1, name: 'Boné Cristo Redentor', collectionName: 'Cristo Redentor', productTypeName: 'Bonés', priceRetail: 30, priceWholesale: 22 },
    { id: 7, name: 'Jogo Americano Borboletas', collectionName: 'Cristo Redentor', productTypeName: 'Jogos Americanos', priceRetail: 35, priceWholesale: 26.50 },
    { id: 100, name: 'Mouse Pad Borboletas', collectionName: 'Cristo Redentor', productTypeName: 'Mouse Pads', priceRetail: 19, priceWholesale: 10.68 },
    { id: 9, name: 'Copo Eco Marchetaria', collectionName: 'Cristo Redentor', productTypeName: 'Copos', priceRetail: 29, priceWholesale: 21.50 },
    { id: 17, name: 'Bolsa Marchetaria', collectionName: 'Cristo Redentor', productTypeName: 'Bolsas', priceRetail: 75, priceWholesale: 56 },
    { id: 20, name: 'Poster Borda Espelhada', collectionName: 'Cristo Redentor', productTypeName: 'Posters', priceRetail: 79, priceWholesale: 42 },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params: any = {};

        if (collection) params.collection = collection;
        if (productType) params.type = productType;
        if (featured) params.featured = 'true';
        if (limit) params.limit = limit;

        const response = await productsAPI.getAll(params);
        setProducts(response.data);
      } catch (err) {
        // Silently use sample data when API is not available
        let filtered = [...sampleProducts];
        if (limit) filtered = filtered.slice(0, limit);
        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [collection, productType, featured, limit]);

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    const price = getPrice(product);
    addItem({
      id: product.id,
      name: product.name,
      designer: product.collectionName,
      price: price,
    });
  };

  if (loading) {
    return (
      <section className="product-grid-section">
        <div className="product-grid">
          {[1, 2, 3, 4, 5, 6].slice(0, limit || 6).map((n) => (
            <div key={n} className="product-card skeleton">
              <div className="product-image-container">
                <div className="skeleton-image"></div>
              </div>
              <div className="product-info">
                <div className="skeleton-text"></div>
                <div className="skeleton-text small"></div>
                <div className="skeleton-text small"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="product-grid-section">
        <div className="no-products">
          <p>Nenhum produto encontrado.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="product-grid-section">
      <div className="product-grid">
        {products.map((product) => {
          const price = getPrice(product);
          const retailPrice = product.priceRetail || product.price;

          return (
            <article key={product.id} className="product-card">
              <Link to={`/produto/${product.id}`} className="product-link">
                <div className="product-image-container">
                  {(() => {
                    const sampleImages = [
                      "/produto-teste.jpg",
                      "/Bolsa-asadelta.jpeg",
                      "/Bolsa-caramelo.jpeg",
                      "/Bolsa-verde.jpeg",
                      "/Bosla-borboleta.jpeg"
                    ];
                    const imgIndex = (parseInt(product.id) || 0) % sampleImages.length;
                    return (
                      <img
                        src={sampleImages[imgIndex]}
                        alt={product.name}
                        className="product-image"
                        onLoad={(e: any) => {
                          e.target.style.opacity = '1';
                        }}
                        onError={(e: any) => {
                          e.target.style.display = 'none';
                        }}
                        style={{ opacity: 0, transition: 'opacity 0.3s' }}
                      />
                    );
                  })()}
                  <div className="product-image-placeholder">
                    <span>{product.name.charAt(0)}</span>
                  </div>
                  <span className="product-collection-badge">{product.collectionName}</span>
                  {isWholesale && (
                    <span className="product-wholesale-badge">Atacado</span>
                  )}
                  <button
                    className="quick-add-button"
                    onClick={(e) => handleQuickAdd(e, product)}
                    aria-label="Adicionar ao carrinho"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Adicionar
                  </button>
                </div>
                <div className="product-info">
                  <span className="product-type">{product.productTypeName}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-price-container">
                    {isWholesale && retailPrice !== price && (
                      <span className="product-price-original">
                        R$ {retailPrice.toFixed(2)}
                      </span>
                    )}
                    <p className={`product-price ${isWholesale ? 'wholesale' : ''}`}>
                      R$ {price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProductGrid;
