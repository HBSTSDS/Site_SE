import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './PrivacyPage.css';

const PrivacyPage = () => {
  return (
    <>
      <Header />
      <main className="privacy-page">
        <section className="privacy-hero">
          <div className="privacy-hero-content">
            <h1>Segurança e Privacidade</h1>
            <p>Termos e Condições da Souvenir Editions</p>
          </div>
        </section>

        <section className="privacy-content">
          <div className="privacy-container">
            
            <div className="privacy-intro">
              <p>
                Bem-vindo(a) à Souvenir Editions. Vendemos souvenirs do Cristo Redentor e de outros pontos turísticos, 
                produzidos em resina de poliéster, com acabamento artesanal. Ao acessar e comprar em nosso site, você 
                concorda com estes Termos e Condições.
              </p>
              <div className="company-info">
                <p><strong>Razão social/CNPJ:</strong> MAVIMIX ADESIVOS DECORATIVOS LTDA. • CNPJ 06.340.575/0001-30</p>
                <p><strong>Endereço:</strong> Avenida Brasil, 12.025</p>
                <p><strong>Contato:</strong> contato@souvenireditions.com • WhatsApp: (21) 96526-4790</p>
              </div>
            </div>

            <div className="privacy-section">
              <h2>1. Características dos produtos (peças exclusivas)</h2>
              <ul>
                <li>Cada peça é única: variações de cor, microbolhas, marmorização, veios e nuances de brilho são naturais do processo artesanal e não configuram defeito.</li>
                <li>Fotos no site são ilustrativas; pode haver pequena variação de tonalidade por iluminação/monitor.</li>
                <li>Medidas e peso podem apresentar tolerância de fabricação.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>2. Cadastro, conta e comunicações</h2>
              <p>
                Para comprar, você pode criar uma conta ou finalizar como convidado(a). As informações informadas devem 
                ser verdadeiras e atualizadas.
              </p>
              <p>
                Ao preencher "Contato", assinar a newsletter ou comprar, você autoriza o envio de e-mails com novidades 
                e promoções (você pode cancelar quando quiser).
              </p>
              <p>
                Tratamos dados pessoais conforme nossa Política de Privacidade e a LGPD.
              </p>
            </div>

            <div className="privacy-section">
              <h2>3. Preços, promoções e disponibilidade</h2>
              <ul>
                <li>Preços, prazos e condições exibidos no site são válidos apenas online e podem ser alterados sem aviso prévio.</li>
                <li>Promoções têm estoque e período limitados; adicionar ao carrinho não garante reserva.</li>
                <li>Em caso de erro evidente de preço/descrição, poderemos cancelar o pedido com estorno integral.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>4. Pagamentos e nota fiscal</h2>
              <p>Aceitamos: cartão de crédito/débito, Pix, boleto, carteiras digitais.</p>
              <p>Pedidos podem passar por análise antifraude. Se não aprovados, o pagamento é estornado.</p>
              <p>Emitimos NF-e para todas as vendas.</p>
            </div>

            <div className="privacy-section">
              <h2>5. Processamento, envio e prazos</h2>
              <ul>
                <li>Prazo de processamento: até 5 (cinco) dias úteis após confirmação do pagamento (produção, conferência e preparação).</li>
                <li>Após a postagem, você recebe o código de rastreio. O prazo de entrega é de responsabilidade da transportadora/Correios e varia por região.</li>
                <li>Frete, modalidades e valores são informados no checkout.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>6. Recebimento e conferência</h2>
              <ul>
                <li>Recuse a mercadoria se a embalagem estiver violada ou danificada.</li>
                <li>Ao receber, confira imediatamente: quantidade, modelo e integridade.</li>
                <li>Problemas devem ser comunicados à Souvenir Editions o quanto antes via e-mail ou WhatsApp, com fotos/vídeo.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>7. Direito de arrependimento (compras online)</h2>
              <p>
                Conforme o Código de Defesa do Consumidor (art. 49), você pode desistir da compra em até <strong>7 (sete) dias corridos</strong> a 
                contar do recebimento.
              </p>
              <ul>
                <li>O produto deve ser devolvido sem uso, com embalagem e acessórios originais e NF-e.</li>
                <li>Após o recebimento e conferência, faremos estorno integral pelo mesmo meio de pagamento.</li>
                <li>Frete de devolução por arrependimento: segue a nossa Política de Troca e Garantia.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>8. Trocas e defeitos de fabricação</h2>
              <p>
                Em até 7 dias corridos do recebimento, oferecemos troca imediata sem análise mediante apresentação da NF-e.
              </p>
              <p>
                Após esse prazo, casos de defeito de fabricação seguem avaliação técnica e prazos legais.
              </p>
              <p>
                <strong>Excluem-se de garantia:</strong> sinais de mau uso, queda, umidade, agentes químicos, calor excessivo, 
                impactos e modificações.
              </p>
            </div>

            <div className="privacy-section">
              <h2>9. Política de Troca e Garantia (resumo)</h2>
              <ul>
                <li><strong>Troca imediata (até 7 dias):</strong> com NF-e, produto sem uso e com embalagem/acessórios. Opções: troca por item igual (se houver estoque) ou vale/crédito no valor pago.</li>
                <li><strong>Arrependimento (7 dias):</strong> estorno após conferência.</li>
                <li><strong>Defeito/erro no envio:</strong> frete por conta da Souvenir Editions.</li>
                <li><strong>Troca por gosto/tamanho/cor (sem defeito):</strong> frete por conta do cliente.</li>
              </ul>
              <p>Consulte a versão completa em <a href="/garantia">Política de Troca e Garantia</a> no site.</p>
            </div>

            <div className="privacy-section">
              <h2>10. Procedimento para trocas/devoluções</h2>
              <p>Envie e-mail para <a href="mailto:contato@souvenireditions.com">contato@souvenireditions.com</a> com assunto <strong>TROCA/DEVOLUÇÃO — nº do pedido</strong> e:</p>
              <ul>
                <li>Nome e CPF, nº do pedido, data de compra/recebimento;</li>
                <li>Descrição do motivo; fotos/vídeo da peça e da embalagem;</li>
                <li>Preferência (troca, vale/crédito ou estorno — quando aplicável).</li>
              </ul>
              <p>Responderemos com instruções de postagem e prazos.</p>
              <p>Se preferir, fale pelo <a href="https://wa.me/5521965264790">WhatsApp: (21) 96526-4790</a>.</p>
            </div>

            <div className="privacy-section">
              <h2>11. Cuidados e uso</h2>
              <ul>
                <li>Mantenha as peças em local seco, longe de calor excessivo, sol forte e produtos químicos.</li>
                <li>Limpeza com pano macio levemente úmido; não use abrasivos/solventes.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>12. Propriedade intelectual</h2>
              <p>
                Marcas, logotipos, textos, fotos e layout do site são de titularidade da Souvenir Editions ou licenciados 
                e não podem ser usados sem autorização expressa.
              </p>
            </div>

            <div className="privacy-section">
              <h2>13. Limitação de responsabilidade</h2>
              <p>
                Não nos responsabilizamos por indisponibilidade do site por motivos de força maior, por atrasos de transportadoras, 
                ou por danos decorrentes de uso indevido dos produtos.
              </p>
              <p>
                Em nenhuma hipótese nossa responsabilidade excederá o valor pago pelo pedido correspondente.
              </p>
            </div>

            <div className="privacy-section">
              <h2>14. Privacidade e segurança (resumo)</h2>
              <ul>
                <li>Coletamos e tratamos dados conforme a LGPD para fins de atendimento, faturamento, entrega e marketing (quando consentido).</li>
                <li>Não compartilhamos dados com terceiros sem base legal.</li>
                <li>Detalhes na Política de Privacidade.</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>15. Alterações dos Termos</h2>
              <p>
                Podemos atualizar estes Termos a qualquer momento. As versões vigentes estarão sempre publicadas no site 
                com a data de atualização.
              </p>
            </div>

            <div className="privacy-section">
              <h2>16. Foro e legislação aplicável</h2>
              <p>
                Aplica-se a legislação brasileira. Fica eleito o foro da Comarca do Rio de Janeiro/RJ, salvo disposição 
                legal em contrário.
              </p>
            </div>

            <div className="privacy-footer">
              <p><strong>Última atualização: 25/09/2025 — Souvenir Editions</strong></p>
              <p>Contato oficial: <a href="mailto:contato@souvenireditions.com">contato@souvenireditions.com</a> • WhatsApp <a href="https://wa.me/5521965264790">(21) 96526-4790</a></p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPage;
