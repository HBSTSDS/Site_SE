import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../../components/Header';
import ProductGrid from '../../components/ProductGrid';
import Footer from '../../components/Footer';
import './ProductsPage.css';

// SVG Icons minimalistas para tipos de produtos
const ProductTypeIcons = {
  bolsas: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 6h12l1 14H5L6 6z" />
      <path d="M9 6V4a3 3 0 0 1 6 0v2" />
    </svg>
  ),
  copos: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 2h8l-1 18H9L8 2z" />
      <path d="M6 2h12" />
      <ellipse cx="12" cy="20" rx="3" ry="1" />
    </svg>
  ),
  posters: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),
  'jogos-americanos': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="6" width="20" height="12" rx="1" />
      <line x1="2" y1="10" x2="22" y2="10" />
      <line x1="2" y1="14" x2="22" y2="14" />
    </svg>
  ),
  'bones': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C8 2 4 5 4 9c0 2 1 4 3 5l-1 7h12l-1-7c2-1 3-3 3-5 0-4-4-7-8-7z" />
      <path d="M8 9h8" />
    </svg>
  ),
  'mouse-pads': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <rect x="8" y="8" width="8" height="5" rx="4" />
      <line x1="12" y1="13" x2="12" y2="16" />
    </svg>
  ),
};

const ProductsPage = () => {
  const { type } = useParams();
  const [activeCollection, setActiveCollection] = useState('all');

  const collections = [
    { slug: 'all', name: 'Todas' },
    { slug: 'cristo-redentor', name: 'Cristo Redentor' },
    { slug: 'maracana', name: 'Maracanã' },
    { slug: 'rio-de-janeiro', name: 'Rio de Janeiro' },
    { slug: 'buzios', name: 'Búzios' },
    { slug: 'sao-paulo', name: 'São Paulo' },
  ];

  const productTypes = {
    'bolsas': { name: 'Bolsas' },
    'copos': { name: 'Copos' },
    'posters': { name: 'Posters' },
    'jogos-americanos': { name: 'Jogos Americanos' },
    'bones': { name: 'Bonés' },
    'mouse-pads': { name: 'Mouse Pads' },
  };

  const currentType = type ? productTypes[type] : null;

  // Reset collection filter when type changes
  useEffect(() => {
    setActiveCollection('all');
  }, [type]);

  return (
    <>
      <Header />
      <main className="products-page">
        {/* Page Header */}
        <section className="products-header">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            {type ? (
              <>
                <Link to="/produtos">Produtos</Link>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{currentType?.name}</span>
              </>
            ) : (
              <span className="breadcrumb-current">Produtos</span>
            )}
          </nav>
          
          <h1 className="products-title">
            {currentType ? (
              <>
                <span className="products-title-icon">{ProductTypeIcons[type]}</span>
                {currentType.name}
              </>
            ) : (
              'Todos os Produtos'
            )}
          </h1>

          {/* Product Type Links */}
          {!type && (
            <div className="product-type-links">
              {Object.entries(productTypes).map(([slug, info]) => (
                <Link key={slug} to={`/produtos/${slug}`} className="product-type-link">
                  <span className="product-type-link-icon">{ProductTypeIcons[slug]}</span>
                  {info.name}
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Collection Filter */}
        <section className="products-filters">
          <div className="filter-buttons">
            {collections.map((col) => (
              <button
                key={col.slug}
                className={`filter-btn ${activeCollection === col.slug ? 'active' : ''}`}
                onClick={() => setActiveCollection(col.slug)}
              >
                {col.name}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="products-grid">
          <ProductGrid 
            productType={type || null}
            collection={activeCollection !== 'all' ? activeCollection : null}
          />
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductsPage;
