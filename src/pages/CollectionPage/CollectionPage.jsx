import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collectionsAPI, productsAPI } from '../../services/api';
import Header from '../../components/Header';
import ProductGrid from '../../components/ProductGrid';
import Footer from '../../components/Footer';
import './CollectionPage.css';

const CollectionPage = () => {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeType, setActiveType] = useState('all');

  const productTypes = [
    { slug: 'all', name: 'Todos' },
    { slug: 'bolsas', name: 'Bolsas' },
    { slug: 'copos', name: 'Copos' },
    { slug: 'posters', name: 'Posters' },
    { slug: 'jogos-americanos', name: 'Jogos Americanos' },
    { slug: 'mouse-pads', name: 'Mouse Pads' },
  ];

  // Fallback collections
  const fallbackCollections = {
    'cristo-redentor': { name: 'Cristo Redentor', description: 'Souvenirs do monumento mais famoso do Brasil' },
    'maracana': { name: 'Maracanã', description: 'Para os apaixonados por futebol' },
    'rio-de-janeiro': { name: 'Rio de Janeiro', description: 'A cidade maravilhosa em cada detalhe' },
    'buzios': { name: 'Búzios', description: 'O charme praiano em souvenirs exclusivos' },
    'sao-paulo': { name: 'São Paulo', description: 'A energia da maior cidade do país' },
  };

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        setLoading(true);
        const response = await collectionsAPI.getBySlug(slug);
        setCollection(response.data);
      } catch (err) {
        console.log('API not available, using fallback data');
        const fallback = fallbackCollections[slug];
        if (fallback) {
          setCollection({ ...fallback, slug, productCount: 5 });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCollection();
    setActiveType('all'); // Reset filter when collection changes
  }, [slug]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="collection-page">
          <div className="collection-loading">
            <div className="loading-spinner"></div>
            <p>Carregando coleção...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!collection) {
    return (
      <>
        <Header />
        <main className="collection-page">
          <div className="collection-not-found">
            <h1>Coleção não encontrada</h1>
            <p>A coleção que você procura não existe.</p>
            <Link to="/colecoes" className="btn-primary">Ver Todas as Coleções</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="collection-page">
        {/* Collection Hero */}
        <section className="collection-hero">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/colecoes">Coleções</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{collection.name}</span>
          </nav>
          <h1 className="collection-title">{collection.name}</h1>
          <p className="collection-description">{collection.description}</p>
          <span className="collection-badge">{collection.productCount || 0} produtos</span>
        </section>

        {/* Product Type Filter */}
        <section className="collection-filters">
          <div className="filter-buttons">
            {productTypes.map((type) => (
              <button
                key={type.slug}
                className={`filter-btn ${activeType === type.slug ? 'active' : ''}`}
                onClick={() => setActiveType(type.slug)}
              >
                {type.name}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="collection-products">
          <ProductGrid 
            collection={slug} 
            productType={activeType !== 'all' ? activeType : null}
          />
        </section>

        {/* Other Collections */}
        <section className="other-collections">
          <h2 className="section-title">Outras Coleções</h2>
          <div className="other-collections-grid">
            {Object.entries(fallbackCollections)
              .filter(([s]) => s !== slug)
              .slice(0, 4)
              .map(([s, c]) => (
                <Link key={s} to={`/colecao/${s}`} className="other-collection-card">
                  <span className="other-collection-name">{c.name}</span>
                </Link>
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CollectionPage;
