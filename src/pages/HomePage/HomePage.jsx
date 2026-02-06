import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import CollectionGrid from '../../components/CollectionGrid';
import ProductGrid from '../../components/ProductGrid';
import Footer from '../../components/Footer';
import './HomePage.css';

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

const HomePage = () => {
  const productTypes = [
    { slug: 'bolsas', name: 'Bolsas' },
    { slug: 'copos', name: 'Copos' },
    { slug: 'posters', name: 'Posters' },
    { slug: 'jogos-americanos', name: 'Jogos Americanos' },
    { slug: 'bones', name: 'Bonés' },
    { slug: 'mouse-pads', name: 'Mouse Pads' },
  ];

  return (
    <div className="home-page">
      <Header />
      
      <Hero />

      {/* Collections Section */}
      <section className="home-section">
        <h2 className="section-title">Nossas Coleções</h2>
        <CollectionGrid />
        <div className="section-cta">
          <Link to="/colecoes" className="btn-secondary">
            Ver Todas as Coleções
          </Link>
        </div>
      </section>

      {/* Product Types Section */}
      <section className="home-section product-types-section">
        <h2 className="section-title">Nossos Produtos</h2>
        <div className="product-types-grid">
          {productTypes.map((type) => (
            <Link 
              key={type.slug} 
              to={`/produtos/${type.slug}`}
              className="product-type-card"
            >
              <span className="product-type-icon">
                {ProductTypeIcons[type.slug]}
              </span>
              <span className="product-type-name">{type.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="home-section">
        <h2 className="section-title">Destaques</h2>
        <ProductGrid featured={true} limit={8} />
        <div className="section-cta">
          <Link to="/produtos" className="btn-primary">
            Ver Todos os Produtos
          </Link>
        </div>
      </section>

      {/* About Souvenir Section */}
      <section className="home-section about-section">
        <div className="about-content">
          <h2 className="about-title">Sobre a Souvenir Editions</h2>
          <p className="about-text">
            Criamos souvenirs exclusivos inspirados nos pontos turísticos mais 
            icônicos do Brasil. Cada produto é desenvolvido com carinho para 
            eternizar suas melhores memórias de viagem.
          </p>
          <p className="about-text">
            <strong>Bolsas, copos, posters, jogos americanos e bonés</strong> — 
            tudo com a qualidade e o design que você merece.
          </p>
          <Link to="/sobre" className="btn-secondary">
            Conheça Nossa História
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
