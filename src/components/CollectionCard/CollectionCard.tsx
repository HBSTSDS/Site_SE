import { Link } from 'react-router-dom';
import './CollectionCard.css';

const CollectionCard = ({ collection }) => {
  const { slug, name, description, productCount, image } = collection;

  return (
    <Link to={`/colecao/${slug}`} className="collection-card">
      <div className="collection-image">
        <div className="collection-placeholder">
          <span>{name.charAt(0)}</span>
        </div>
        <div className="collection-overlay">
          <span className="collection-badge">{name}</span>
        </div>
      </div>
      <div className="collection-info">
        <h3 className="collection-name">{name}</h3>
        <p className="collection-description">{description}</p>
        <span className="collection-count">
          {productCount} {productCount === 1 ? 'produto' : 'produtos'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default CollectionCard;
