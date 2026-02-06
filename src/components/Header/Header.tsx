import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUserType, USER_TYPES } from '../../context/UserTypeContext';
import './Header.css';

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

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { itemCount, openCart } = useCart();
  const { userType, toggleUserType, isWholesale, isAuthenticated, user } = useUserType();
  const dropdownRef = useRef(null);

  const collections = [
    { name: 'Cristo Redentor', slug: 'cristo-redentor' },
    { name: 'Maracanã', slug: 'maracana' },
    { name: 'Rio de Janeiro', slug: 'rio-de-janeiro' },
    { name: 'Búzios', slug: 'buzios' },
    { name: 'São Paulo', slug: 'sao-paulo' },
  ];

  const productTypes = [
    { name: 'Bolsas', slug: 'bolsas' },
    { name: 'Copos', slug: 'copos' },
    { name: 'Posters', slug: 'posters' },
    { name: 'Jogos Americanos', slug: 'jogos-americanos' },
    { name: 'Bonés', slug: 'bones' },
    { name: 'Mouse Pads', slug: 'mouse-pads' },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleToggleToWholesale = () => {
    if (!isAuthenticated) {
      navigate('/account');
      return;
    }
    toggleUserType();
  };

  return (
    <>
      {/* User Type Toggle Banner - Apenas para ADMIN */}
      {isAuthenticated && user?.username === 'ADM13' && (
        <div className={`user-type-banner ${isWholesale ? 'wholesale' : 'retail'}`}>
          <div className="user-type-toggle">
            <button 
              className={`user-type-btn ${!isWholesale ? 'active' : ''}`}
              onClick={() => isWholesale ? toggleUserType() : null}
            >
              🛍️ Cliente
            </button>
            <button 
              className={`user-type-btn ${isWholesale ? 'active' : ''}`}
              onClick={() => !isWholesale ? handleToggleToWholesale() : null}
            >
              🏪 Lojista
            </button>
          </div>
          <div className="user-type-info">
            <span className="user-logged-name">👤 {user.name} |</span>
            <span className="user-type-label">
              {isWholesale ? 'Preços de Atacado' : 'Preços de Varejo'}
            </span>
          </div>
        </div>
      )}

      {/* Announcement Banner */}
      <div className="announcement-banner">
        <p>Frete grátis em compras acima de R$150</p>
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="header-container">
          {/* Mobile Menu Button */}
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Logo */}
          <Link to="/" className="logo">
            <img src="/site-logo.jpeg" alt="" className="logo-image" />
            <span className="logo-text">Souvenir Editions</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-desktop" ref={dropdownRef}>
            <ul className="nav-list">
              {/* Coleções Dropdown */}
              <li className="nav-item has-dropdown">
                <button 
                  className={`nav-link dropdown-trigger ${activeDropdown === 'collections' ? 'active' : ''}`}
                  onClick={() => toggleDropdown('collections')}
                >
                  Coleções
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className={`dropdown-menu ${activeDropdown === 'collections' ? 'open' : ''}`}>
                  {collections.map((item) => (
                    <Link 
                      key={item.slug} 
                      to={`/colecao/${item.slug}`} 
                      className="dropdown-item"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="dropdown-divider"></div>
                  <Link 
                    to="/colecoes" 
                    className="dropdown-item dropdown-view-all"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Ver todas as coleções →
                  </Link>
                </div>
              </li>

              {/* Produtos Dropdown */}
              <li className="nav-item has-dropdown">
                <button 
                  className={`nav-link dropdown-trigger ${activeDropdown === 'products' ? 'active' : ''}`}
                  onClick={() => toggleDropdown('products')}
                >
                  Produtos
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className={`dropdown-menu ${activeDropdown === 'products' ? 'open' : ''}`}>
                  {productTypes.map((item) => (
                    <Link 
                      key={item.slug} 
                      to={`/produtos/${item.slug}`} 
                      className="dropdown-item dropdown-item-with-icon"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="dropdown-icon">{ProductTypeIcons[item.slug]}</span>
                      {item.name}
                    </Link>
                  ))}
                  <div className="dropdown-divider"></div>
                  <Link 
                    to="/produtos" 
                    className="dropdown-item dropdown-view-all"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Ver todos os produtos →
                  </Link>
                </div>
              </li>

              <li className="nav-item">
                <Link to="/sobre" className="nav-link">Sobre</Link>
              </li>

              {/* Admin Menu - Apenas para ADM13 */}
              {isAuthenticated && user?.username === 'ADM13' && (
                <li className="nav-item has-dropdown">
                  <button 
                    className={`nav-link dropdown-trigger admin-menu-trigger ${activeDropdown === 'admin' ? 'active' : ''}`}
                    onClick={() => toggleDropdown('admin')}
                  >
                    Admin
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className={`dropdown-menu ${activeDropdown === 'admin' ? 'open' : ''}`}>
                    <Link 
                      to="/admin/clientes" 
                      className="dropdown-item"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Gerenciar Clientes
                    </Link>
                    <Link 
                      to="/admin/newsletter" 
                      className="dropdown-item"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Newsletter & Campanhas
                    </Link>
                  </div>
                </li>
              )}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <Link to="/account" className="action-link" aria-label="Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
            <button 
              className="action-link cart-link" 
              onClick={openCart}
              aria-label="Abrir carrinho"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-mobile-list">
            <li className="nav-mobile-section">
              <span className="nav-mobile-section-title">Coleções</span>
              {collections.map((item) => (
                <Link 
                  key={item.slug}
                  to={`/colecao/${item.slug}`} 
                  className="nav-mobile-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </li>
            <li className="nav-mobile-divider"></li>
            <li className="nav-mobile-section">
              <span className="nav-mobile-section-title">Produtos</span>
              {productTypes.map((item) => (
                <Link 
                  key={item.slug}
                  to={`/produtos/${item.slug}`} 
                  className="nav-mobile-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-mobile-icon">{ProductTypeIcons[item.slug]}</span>
                  {item.name}
                </Link>
              ))}
            </li>
            <li className="nav-mobile-divider"></li>
            <li>
              <Link 
                to="/sobre" 
                className="nav-mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
            </li>
            <li>
              <Link 
                to="/account" 
                className="nav-mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Minha Conta
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
