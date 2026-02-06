import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './PolicyPage.css';

const PolicyPage = () => {
  const policies = [
    {
      title: 'Trocas e Devoluções',
      description: 'Política completa de trocas, devoluções e garantia. Saiba seus direitos, prazos e procedimentos.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="23 4 23 10 17 10"></polyline>
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
      ),
      link: '/garantia',
      highlights: [
        'Direito de arrependimento (7 dias)',
        'Troca por defeito de fabricação',
        'Procedimentos e prazos',
        'Contatos do SAC'
      ]
    },
    {
      title: 'Garantia',
      description: 'Política específica de troca e garantia. Troca imediata em 7 dias, procedimentos e custos de frete.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 11l3 3L22 4"></path>
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
        </svg>
      ),
      link: '/garantias',
      highlights: [
        'Troca imediata em até 7 dias',
        'Defeito de fabricação',
        'Custos de frete',
        'Prazos de conclusão'
      ]
    },
    {
      title: 'Segurança e Privacidade',
      description: 'Termos e condições de uso, política de privacidade e informações sobre segurança de dados.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      link: '/seguranca-privacidade',
      highlights: [
        'Características dos produtos',
        'Pagamentos e nota fiscal',
        'Processamento e envio',
        'Proteção de dados (LGPD)'
      ]
    }
  ];

  return (
    <>
      <Header />
      <main className="policy-page">
        <header className="policy-header">
          <div className="policy-container">
            <h1>Políticas da Loja</h1>
            <p>Todas as informações importantes sobre compra, troca, garantia e segurança.</p>
          </div>
        </header>

        <section className="policy-index">
          <div className="policy-container">
            <div className="policy-cards">
              {policies.map((policy, index) => (
                <Link to={policy.link} key={index} className="policy-card">
                  <div className="policy-card-icon">
                    {policy.icon}
                  </div>
                  <h2>{policy.title}</h2>
                  <p className="policy-card-description">{policy.description}</p>
                  <ul className="policy-highlights">
                    {policy.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="policy-card-footer">
                    <span>Ver política completa</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </Link>
              ))}
            </div>

            <div className="policy-contact">
              <h3>Precisa de ajuda?</h3>
              <p>Nossa equipe está pronta para atender você.</p>
              <div className="contact-info">
                <a href="mailto:contato@souvenireditions.com" className="contact-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  contato@souvenireditions.com
                </a>
                <a href="https://wa.me/5521965264790" className="contact-link" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  (21) 96526-4790
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PolicyPage;
