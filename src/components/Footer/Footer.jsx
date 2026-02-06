import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const footerLinks = [
    { name: 'Sobre Nós', path: '/sobre' },
    { name: 'Seja um Revendedor', path: '/seja-um-revendedor' },
    { name: 'Políticas da Loja', path: '/politicas' },
    { name: 'Trocas e Devoluções', path: '/garantia' },
    { name: 'Segurança e Privacidade', path: '/seguranca-privacidade' },
  ];

  const socialLinks = [
    { 
      name: 'Instagram', 
      url: 'https://instagram.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    { 
      name: 'Facebook', 
      url: 'https://facebook.com',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter Section */}
        <div className="footer-section footer-newsletter">
          <h3 className="footer-title">Newsletter</h3>
          <p className="footer-text">
            Inscreva-se para receber novidades e ofertas exclusivas
          </p>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>
        </div>

        {/* Links Section */}
        <div className="footer-section footer-links">
          <h3 className="footer-title">Informações</h3>
          <ul className="footer-list">
            {footerLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="footer-link">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section footer-contact">
          <h3 className="footer-title">Contato</h3>
          <a href="mailto:contato@souvenireditions.com" className="footer-link">
            contato@souvenireditions.com
          </a>
        </div>

        {/* Social Section */}
        <div className="footer-section footer-social">
          <h3 className="footer-title">Siga-nos</h3>
          <div className="social-links">
            {socialLinks.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright & Logo */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © {new Date().getFullYear()} Souvenir Editions. Todos os direitos reservados.
          </p>
          <div className="footer-logo-cristo">
            <img src="/logo-cristo.jpeg" alt="Cristo Redentor" className="cristo-footer-image" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
