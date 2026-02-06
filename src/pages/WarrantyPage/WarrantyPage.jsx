import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './WarrantyPage.css';

const WarrantyPage = () => {
  return (
    <>
      <Header />
      <main className="warranty-page">
        <section className="warranty-hero">
          <div className="warranty-hero-content">
            <h1>Trocas e Devoluções</h1>
            <p>Políticas de garantia, troca e devolução da Souvenir Editions</p>
          </div>
        </section>

        <section className="warranty-content">
          <div className="warranty-container">
            
            <div className="warranty-section">
              <h2>1) Considerações gerais</h2>
              <p>
                O E-Shop Souvenir Editions tem até 5 dias úteis para processar o pedido (produção, conferência e preparação). 
                Normalmente enviamos no mesmo dia ou no dia útil seguinte.
              </p>
              <p>
                Qualquer troca ou devolução deve ser comunicada previamente ao SAC. Envio sem aviso, fora do prazo ou sem 
                os itens/acessórios originais será devolvido ao remetente.
              </p>
              <p className="importante">
                <strong>Importante:</strong> não arcamos com custos de reenvio em casos de entregas malsucedidas por ausência 
                do destinatário ou endereço incorreto. Nesses casos, fale com o SAC para realinharmos a entrega.
              </p>
            </div>

            <div className="warranty-section">
              <h2>2) Direito de arrependimento (compras online)</h2>
              <p>
                Conforme o art. 49 do CDC, você pode desistir da compra em até <strong>7 (sete) dias corridos</strong> a 
                partir do recebimento.
              </p>
              <h3>Condições:</h3>
              <ul>
                <li>Produto sem uso, etiquetado, na embalagem original, com acessórios e NF-e.</li>
                <li>Após o retorno e conferência, faremos estorno integral pelo mesmo meio de pagamento.</li>
                <li>Frete de devolução por arrependimento: por conta do cliente (salvo se a devolução decorrer de erro no envio).</li>
              </ul>
            </div>

            <div className="warranty-section">
              <h2>3) Troca por modelo, tamanho e/ou cor (sem defeito)</h2>
              <p>
                Solicite ao SAC (sac@souvenireditions.com) em até <strong>7 (sete) dias corridos</strong> a partir do recebimento.
              </p>
              <ul>
                <li>Informe pedido, peça recebida e peça desejada (modelo/tamanho/cor).</li>
                <li>Envie o produto sem uso, etiquetado, na embalagem original, com acessórios e NF-e.</li>
              </ul>
              
              <h3>Custos de frete:</h3>
              <ul>
                <li>Troca por gosto/tamanho/cor: frete de ida e volta por conta do cliente.</li>
                <li>Disponibilidade: a troca depende de estoque; se não houver, oferecemos vale/crédito no valor pago.</li>
                <li>Brindes e itens promocionais não têm troca por gosto/tamanho/cor.</li>
              </ul>
            </div>

            <div className="warranty-section">
              <h2>4) Produto com defeito de fabricação ou erro no envio</h2>
              <p>
                Avise o SAC o quanto antes (idealmente em até 7 dias corridos) com fotos/vídeo e a NF-e.
              </p>
              <p>
                Confirmado defeito ou erro no envio, o frete é por conta da Souvenir Editions.
              </p>
              <h3>Soluções possíveis (conforme CDC):</h3>
              <ul>
                <li>Conserto</li>
                <li>Troca por igual/equivalente</li>
                <li>Vale/crédito ou reembolso</li>
              </ul>
              <p>
                <strong>Exclusões de garantia:</strong> sinais de mau uso, queda, umidade, produtos químicos, calor excessivo, 
                impactos ou modificações.
              </p>
            </div>

            <div className="warranty-section">
              <h2>5) Prazos e formas de reembolso</h2>
              <h3>Cartão de crédito:</h3>
              <p>
                O estorno é solicitado imediatamente após a conferência; o crédito pode aparecer em até 2 faturas subsequentes 
                (prazo da administradora).
              </p>
              <h3>Pix/Boleto/Transferência:</h3>
              <p>
                Reembolso em até 10 dias úteis após a conferência, para a mesma titularidade do pedido.
              </p>
            </div>

            <div className="warranty-section">
              <h2>6) Como solicitar (passo a passo)</h2>
              <ol>
                <li>
                  <strong>Escreva para:</strong> sac@souvenireditions.com<br />
                  <strong>Assunto:</strong> TROCA/DEVOLUÇÃO — nº do pedido<br />
                  <strong>Inclua:</strong> nome e CPF, nº do pedido, data de recebimento, motivo, e fotos/vídeo (produto + embalagem).
                </li>
                <li>Receba as instruções de postagem (código de logística reversa ou endereço).</li>
                <li>Envie o produto conforme orientações. Guarde o comprovante.</li>
                <li>
                  <strong>Análise e conclusão:</strong> após a chegada ao nosso centro de distribuição, concluímos 
                  troca/vale/estorno conforme o caso.
                </li>
              </ol>
            </div>

            <div className="warranty-section">
              <h2>7) Condições do produto para aceitar troca/devolução</h2>
              <ul>
                <li>Sem sinais de uso ou avaria.</li>
                <li>Etiquetas afixadas e embalagem original (quando aplicável).</li>
                <li>Acessórios e manuais incluídos.</li>
                <li>NF-e do pedido.</li>
              </ul>
              <p>
                Produtos artesanais podem apresentar pequenas variações de cor, veios e textura — isso é característica 
                natural do processo e não configura defeito.
              </p>
            </div>

            <div className="warranty-section">
              <h2>8) Entregas sem sucesso e devolvidas ao remetente</h2>
              <ul>
                <li>Reenvio mediante novo frete por conta do cliente.</li>
                <li>Se preferir cancelar, aplicamos estorno do valor do produto (descontados fretes já incorridos), após o retorno e conferência.</li>
              </ul>
            </div>

            <div className="warranty-section contact-section">
              <h2>9) Contatos do SAC</h2>
              <p>
                <strong>E-mail:</strong> <a href="mailto:sac@souvenireditions.com">sac@souvenireditions.com</a>
              </p>
              <p>
                <strong>WhatsApp:</strong> <a href="https://wa.me/5521965264790">(21) 96526-4790</a>
              </p>
              <p className="office-hours">
                Atendimento em dias úteis, das 09h às 18h (horário de Brasília).
              </p>
            </div>

            <div className="warranty-footer">
              <p><strong>Souvenir Editions — Lembranças que encantam. Memórias que permanecem.</strong></p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default WarrantyPage;
