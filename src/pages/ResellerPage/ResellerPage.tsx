import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './ResellerPage.css';

const ResellerPage = () => {
  return (
    <>
      <Header />
      <main className="reseller-page">
        <section className="reseller-hero">
          <div className="reseller-container">
            <h1>Seja um Revendedor Souvenir Editions</h1>
            <p>Leve o melhor do design brasileiro para a sua loja com condições exclusivas de atacado.</p>
          </div>
        </section>

        <section className="reseller-benefits">
          <div className="reseller-container">
            <h2 className="section-title">Por que revender nossos produtos?</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <h3>Alta Rentabilidade</h3>
                <p>Margens competitivas pensadas para o sucesso do seu negócio.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <h3>Design Diferenciado</h3>
                <p>Produtos que se destacam na vitrine e atraem clientes exigentes.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h3>Pronta Entrega</h3>
                <p>Estoque regular e logística eficiente para todo o Brasil.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3>Parceria de Longo Prazo</h3>
                <p>Suporte dedicado e materiais de PDV para potencializar suas vendas.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="reseller-how-it-works">
          <div className="reseller-container">
            <div className="how-content">
              <h2>Como Funciona?</h2>
              <div className="steps-list">
                <div className="step-card">
                  <span className="step-number">01</span>
                  <div className="step-text">
                    <h3>Crie sua Conta</h3>
                    <p>Acesse nossa página de conta e faça seu cadastro básico.</p>
                  </div>
                </div>
                <div className="step-card">
                  <span className="step-number">02</span>
                  <div className="step-text">
                    <h3>Solicite Acesso Lojista</h3>
                    <p>Entre em contato conosco informando seu CNPJ para liberação do modo atacado.</p>
                  </div>
                </div>
                <div className="step-card">
                  <span className="step-number">03</span>
                  <div className="step-text">
                    <h3>Compre com Desconto</h3>
                    <p>Uma vez aprovado, você verá os preços de atacado automaticamente ao logar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="reseller-cta">
          <div className="reseller-container">
            <div className="cta-box">
              <h2>Pronto para começar?</h2>
              <p>Cadastre-se agora ou entre em contato direto pelo WhatsApp para tirar suas dúvidas.</p>
              <div className="cta-buttons">
                <a href="/account" className="btn-primary">Criar Minha Conta</a>
                <a href="https://wa.me/5521973168642" className="btn-secondary-outline">Falar com Consultor</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ResellerPage;
