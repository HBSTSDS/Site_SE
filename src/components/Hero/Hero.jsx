import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Souvenirs Exclusivos dos
          <span className="hero-title-accent"> Melhores Pontos Turísticos</span>
        </h1>
        <p className="hero-subtitle">
          Cristo Redentor • Maracanã • Rio de Janeiro • Búzios • São Paulo
        </p>
        <p className="hero-products">
          Bolsas • Copos • Posters • Jogos Americanos • Mouse Pads
        </p>
        <div className="hero-actions">
          <Link to="/colecoes" className="btn-primary hero-btn">
            Ver Coleções
          </Link>
          <Link to="/produtos" className="btn-secondary hero-btn">
            Ver Produtos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
