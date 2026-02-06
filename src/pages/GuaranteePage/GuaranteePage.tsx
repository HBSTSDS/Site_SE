import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './GuaranteePage.css';

const GuaranteePage = () => {
  return (
    <>
      <Header />
      <main className="guarantee-page">
        <section className="guarantee-hero">
          <div className="guarantee-hero-content">
            <h1>Garantia</h1>
            <p>Política de Troca e Garantia da Souvenir Editions</p>
          </div>
        </section>

        <section className="guarantee-content">
          <div className="guarantee-container">
            
            <div className="guarantee-intro">
              <p>
                A Souvenir Editions vende souvenirs do Cristo Redentor e de outros pontos turísticos do Brasil. 
                Nosso compromisso é que você receba seus produtos em perfeito estado. Confira abaixo nossa política 
                de trocas e garantias.
              </p>
            </div>

            <div className="guarantee-section">
              <h2>1) Troca imediata em até 7 dias (sem análise)</h2>
              <p>
                Se a sua peça foi adquirida há menos de <strong>7 (sete) dias corridos</strong>, oferecemos 
                TROCA IMEDIATA, sem necessidade de análise técnica, desde que apresentada a Nota Fiscal comprovando 
                a data da compra.
              </p>
              <h3>Condições para a troca imediata:</h3>
              <ul>
                <li>Produto sem sinais de uso indevido e com etiquetas/embalagem originais (quando aplicável).</li>
                <li>Nota Fiscal obrigatória.</li>
                <li>Troca por mesmo modelo (quando houver estoque) ou por vale/crédito no mesmo valor pago.</li>
                <li>Válido para compras na loja online e/ou física, contado a partir do recebimento do pedido (para online) ou da data da compra (para físico).</li>
              </ul>
            </div>

            <div className="guarantee-section">
              <h2>2) Arrependimento (compras online)</h2>
              <p>
                Conforme o CDC, você pode desistir da compra em até 7 dias corridos após o recebimento. Neste caso, 
                realizamos estorno do valor pago após o retorno do produto em perfeitas condições.
              </p>
            </div>

            <div className="guarantee-section">
              <h2>3) Defeito de fabricação</h2>
              <p>
                Se o item apresentar defeito de fabricação dentro do prazo legal de garantia, faremos conserto, 
                substituição por igual ou equivalente, ou reembolso, conforme disponibilidade e legislação vigente.
              </p>
            </div>

            <div className="guarantee-section">
              <h2>4) Itens que não se enquadram na troca</h2>
              <ul>
                <li>Danos por mau uso, queda, umidade ou agentes químicos.</li>
                <li>Sinais de manipulação indevida ou modificações no produto.</li>
                <li>Ausência de Nota Fiscal.</li>
              </ul>
            </div>

            <div className="guarantee-section">
              <h2>5) Procedimento para solicitar troca/garantia</h2>
              <p>Envie um e-mail para <a href="mailto:contato@souvenireditions.com">contato@souvenireditions.com</a> com:</p>
              <ul>
                <li>Assunto: TROCA/GARANTIA — nº do pedido</li>
                <li>Nome completo e CPF</li>
                <li>Nº do pedido e data da compra/recebimento</li>
                <li>Descrição do motivo e fotos/vídeo do produto</li>
              </ul>
              <p>
                Você receberá instruções de postagem/devolução. Após o recebimento e conferência, concluímos 
                a troca, vale/crédito ou estorno conforme o caso.
              </p>
            </div>

            <div className="guarantee-section">
              <h2>6) Custos de frete</h2>
              <ul>
                <li><strong>Defeito de fabricação ou erro no envio:</strong> frete por conta da Souvenir Editions.</li>
                <li><strong>Troca por gosto/tamanho/cor dentro de 7 dias:</strong> frete por conta do cliente.</li>
              </ul>
            </div>

            <div className="guarantee-section">
              <h2>7) Prazos de conclusão</h2>
              <ul>
                <li><strong>Trocas imediatas:</strong> até 5 dias úteis após o produto chegar ao nosso centro de distribuição.</li>
                <li><strong>Estornos:</strong> seguem o prazo do meio de pagamento utilizado.</li>
              </ul>
            </div>

            <div className="guarantee-footer">
              <p><strong>Última atualização: 25/09/2025</strong></p>
              <p>Souvenir Editions — Souvenirs oficiais do Cristo e de outros pontos turísticos.</p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default GuaranteePage;
