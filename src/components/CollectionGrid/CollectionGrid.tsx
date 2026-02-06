import { useState, useEffect } from 'react';
import { collectionsAPI } from '../../services/api';
import CollectionCard from '../CollectionCard';
import './CollectionGrid.css';

const CollectionGrid = ({ limit = null }) => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback collections
  const fallbackCollections = [
    { id: 1, slug: 'cristo-redentor', name: 'Cristo Redentor', description: 'Souvenirs do monumento mais famoso do Brasil', productCount: 5 },
    { id: 2, slug: 'maracana', name: 'Maracanã', description: 'Para os apaixonados por futebol', productCount: 4 },
    { id: 3, slug: 'rio-de-janeiro', name: 'Rio de Janeiro', description: 'A cidade maravilhosa em cada detalhe', productCount: 5 },
    { id: 4, slug: 'buzios', name: 'Búzios', description: 'O charme praiano em souvenirs exclusivos', productCount: 4 },
    { id: 5, slug: 'sao-paulo', name: 'São Paulo', description: 'A energia da maior cidade do país', productCount: 5 },
  ];

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        const response = await collectionsAPI.getAll();
        let data = response.data;
        if (limit) {
          data = data.slice(0, limit);
        }
        setCollections(data);
      } catch (err) {
        // Silently use fallback data when API is not available
        setCollections(limit ? fallbackCollections.slice(0, limit) : fallbackCollections);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, [limit]);

  if (loading) {
    return (
      <section className="collection-grid-section">
        <div className="collection-grid">
          {[1, 2, 3, 4, 5].slice(0, limit || 5).map((n) => (
            <div key={n} className="collection-card-skeleton">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-text"></div>
                <div className="skeleton-text small"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="collection-grid-section">
      <div className="collection-grid">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </section>
  );
};

export default CollectionGrid;
