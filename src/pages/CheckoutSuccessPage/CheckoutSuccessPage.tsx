import { useLocation, Link, Navigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './CheckoutSuccessPage.css';

const CheckoutSuccessPage = () => {
  const location = useLocation();
  const orderData = location.state;

  // Redirect to home if no order data
  if (!orderData) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Header />
      <main className="success-page">
        <div className="success-container">
          <div className="success-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>

          <h1 className="success-title">Pedido Confirmado!</h1>
          
          <p className="success-message">
            {orderData.isWhatsApp 
              ? 'Seu pedido foi formatado e o WhatsApp foi aberto. Agora basta enviar a mensagem para nossa equipe!'
              : 'Obrigado pela sua compra. Seu pedido foi recebido e está sendo processado.'}
          </p>
          
          <div className="order-details">
            <div className="order-detail">
              <span className="detail-label">Número do Pedido</span>
              <span className="detail-value">{orderData.orderNumber}</span>
            </div>
            <div className="order-detail">
              <span className="detail-label">Total</span>
              <span className="detail-value">R$ {(Number(orderData.total) || 0).toFixed(2)}</span>
            </div>
          </div>

          <p className="success-info">
            {orderData.isWhatsApp 
              ? 'Caso o WhatsApp não tenha aberto automaticamente, você pode tentar finalizar novamente no carrinho.'
              : 'Você receberá um e-mail de confirmação em breve com os detalhes do seu pedido.'}
          </p>

          <div className="success-actions">
            <Link to="/products" className="continue-shopping">
              Continuar Comprando
            </Link>
            <Link to="/" className="back-home">
              Voltar para Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CheckoutSuccessPage;
