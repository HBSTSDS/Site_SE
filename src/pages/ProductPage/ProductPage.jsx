import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUserType } from '../../context/UserTypeContext';
import { productsAPI } from '../../services/api';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const { getPrice, isWholesale } = useUserType();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // Fallback product data
  const fallbackProduct = {
    id: parseInt(id),
    name: 'Calendário Artístico',
    designer: 'Studio Design',
    year: 2024,
    priceRetail: 189.00,
    priceWholesale: 140.00,
    description: 'Um calendário perpétuo que combina funcionalidade com design atemporal.',
    details: [
      'Material: Alumínio anodizado',
      'Dimensões: 20 x 15 x 3 cm',
    ],
    images: ['/placeholder-1.jpg'],
    stock: 15,
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productsAPI.getById(id);
        setProduct(response.data);
      } catch (err) {
        console.log('API not available, using fallback data');
        setProduct(fallbackProduct);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      const price = getPrice(product);
      addItem({
        id: product.id,
        name: product.name,
        designer: product.collectionName || product.designer,
        price: price,
        image: product.images?.[0] || null,
      }, quantity);
      
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  if (loading) {
// ... loading state remains same ...
    return (
      <>
        <Header />
        <main className="product-page">
          <div className="product-loading">
            <div className="loading-spinner"></div>
            <p>Carregando produto...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
// ... not found state remains same ...
    return (
      <>
        <Header />
        <main className="product-page">
          <div className="product-not-found">
            <h1>Produto não encontrado</h1>
            <Link to="/products" className="back-link">Voltar para produtos</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const currentPrice = getPrice(product);
  const retailPrice = product.priceRetail || product.price || 0;

  return (
    <>
      <Header />
      <main className="product-page">
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/produtos">Produtos</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="product-container">
          {/* Product Images */}
          <div className="product-gallery">
            <div className="product-main-image">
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
                    className="product-detail-image"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                );
              })()}
            </div>
            <div className="product-thumbnails">
              <div className="thumbnail active">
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
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="product-details">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-designer">{product.collectionName || product.designer}</p>
            
            <div className="product-price-container">
              {isWholesale && retailPrice !== currentPrice && (
                <span className="product-price-original">
                  R$ {(Number(retailPrice) || 0).toFixed(2)}
                </span>
              )}
              <p className={`product-price ${isWholesale ? 'wholesale' : ''}`}>
                R$ {(Number(currentPrice) || 0).toFixed(2)}
              </p>
              {isWholesale && <span className="wholesale-badge-text">Preço de Atacado</span>}
            </div>
            
            <div className="product-description">
              <p>{product.description}</p>
            </div>

            {/* Quantity Selector */}
            <div className="quantity-selector">
              <label className="quantity-label">Quantidade</label>
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className="quantity-value">{quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={incrementQuantity}
                >
                  +
                </button>
              </div>
            </div>

            <button 
              className={`add-to-cart-button ${addedToCart ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {addedToCart ? '✓ Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
            </button>

            {product.stock && product.stock < 10 && (
              <p className="stock-warning">
                Apenas {product.stock} unidades em estoque!
              </p>
            )}

            <div className="product-info-section">
              <h3 className="info-title">Detalhes do Produto</h3>
              <ul className="product-details-list">
                {product.details?.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProductPage;
