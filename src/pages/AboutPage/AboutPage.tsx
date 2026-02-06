import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <>
      <Header />
      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-content">
            <h1>Eternizando Memórias do Rio</h1>
            <p>Design exclusivo inspirado na alma carioca e em cada cantinho do Brasil.</p>
          </div>
        </section>

        <section className="about-content-section">
          <div className="about-container">
            <div className="about-full-width">
              <h2>Souvenir Editions</h2>
              <h3 className="subtitle">Mais que uma lembrança, uma memória afetiva.</h3>
              
              <p>
                Bem-vindo a um novo conceito em souvenirs. Na Souvenir Editions, acreditamos que uma lembrança de viagem 
                deve ser muito mais que um simples objeto.
              </p>
              
              <p>
                Ela deve ser a materialização de uma experiência, uma conexão com um momento único, carregada de significado, 
                beleza e praticidade. Nosso propósito é criar <strong>Lembranças que Encantam!</strong>
              </p>
              
              <p>
                Aqui, o souvenir é elevado à categoria de edição. Cada peça é cuidadosamente concebida com um design 
                diferenciado que foge do lugar-comum.
              </p>
              
              <p>
                Trabalhamos com formas contemporâneas, estéticas refinadas e narrativas visuais que capturam a essência 
                de uma cultura ou de um destino, transformando-a em um artefato moderno, desejável e, acima de tudo, encantador.
              </p>
              
              <h3>Design para Viajantes</h3>
              <p>
                Pensando no conforto do viajante, cada criação é projetada para caber com facilidade na bagagem. Seja na 
                mala de mão ou no volume despachado, nossos produtos unem beleza e funcionalidade, garantindo que sua 
                memória especial chegue intacta e sem complicações ao seu lar.
              </p>
              
              <h3>Compromisso com a Excelência</h3>
              <p>
                Nossa produção é um compromisso com a excelência. Selecionamos meticulosamente materiais de alta qualidade, 
                priorizando aqueles com baixo impacto ambiental. Nossa cadeia produtiva é transparente e ética, garantindo 
                que cada criação não apenas encante os olhos, mas também respeite o planeta e as pessoas.
              </p>
              
              <h3>Sustentabilidade em Foco</h3>
              <p>
                A sustentabilidade é o nosso foco. Não faz sentido celebrar a beleza de um destino com um objeto que a ameaça.
              </p>
              
              <p>Por isso, investimos em:</p>
              
              <ul className="sustainability-list">
                <li>
                  <strong>Materiais sustentáveis:</strong> como papel certificado, plásticos recicláveis e metais reaproveitados.
                </li>
                <li>
                  <strong>Produção consciente:</strong> processos que minimizam resíduos e reduzem a pegada de carbono.
                </li>
                <li>
                  <strong>Embalagens ecológicas:</strong> todas as nossas embalagens são recicláveis ou biodegradáveis, 
                  porque cada detalhe conta.
                </li>
              </ul>
              
              <p className="closing">
                Na Souvenir Editions, você leva para casa uma peça de design autoral, uma história para contar e a certeza 
                de que sua escolha contribui para um turismo mais responsável e um futuro mais consciente.
              </p>
              
              <p className="tagline">
                <strong>Lembranças que encantam. Memórias que permanecem.</strong>
              </p>
            </div>
          </div>
        </section>

        <section className="about-cta">
          <div className="about-container">
            <h2>Quer levar nossa marca para sua loja?</h2>
            <p>Descubra as vantagens exclusivas para nossos parceiros lojistas.</p>
            <a href="/seja-um-revendedor" className="btn-secondary">Saiba Mais sobre Revenda</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
