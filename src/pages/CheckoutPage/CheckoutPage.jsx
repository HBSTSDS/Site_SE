import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUserType } from '../../context/UserTypeContext';
import { ordersAPI } from '../../services/api';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, shipping, total, clearCart, itemCount } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { userType, isWholesale } = useUserType();
  const WHATSAPP_NUMBER = '5521973168642'; // Número real da Souvenir Editions

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    complement: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatWhatsAppMessage = () => {
    const typeLabel = isWholesale ? '🏪 ATACADO (Lojista)' : '🛍️ VAREJO';
    
    const message = `📦 *NOVO PEDIDO - SOUVENIR EDITIONS*\n\n` +
      `👤 *Cliente:* ${formData.name}\n` +
      `📱 *Telefone:* ${formData.phone}\n` +
      `📍 *Cidade/UF:* ${formData.city}/${formData.state}\n` +
      `🏷️ *Tipo:* ${typeLabel}\n\n` +
      `🛒 *ITENS DO PEDIDO:*\n` +
      items.map(item => `• ${item.quantity}x ${item.name}\n  Un: R$ ${(Number(item.price) || 0).toFixed(2)} | Sub: *R$ ${((Number(item.price) || 0) * (item.quantity || 0)).toFixed(2)}*`).join('\n') +
      `\n\n---\n` +
      `💰 *VALOR TOTAL: R$ ${(Number(total) || 0).toFixed(2)}*\n` +
      `📦 *Frete:* ${shipping === 0 ? 'Grátis' : `R$ ${(Number(shipping) || 0).toFixed(2)}`}\n` +
      `🏠 *Endereço:* ${formData.address}, ${formData.complement || '-'}, ${formData.zipCode}`;
    
    return encodeURIComponent(message);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const message = formatWhatsAppMessage();
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      
      // Abrir o WhatsApp em nova aba
      window.open(whatsappUrl, '_blank');
      
      // Clear cart and redirect to success page
      setTimeout(() => {
        clearCart();
        navigate('/checkout/success', { 
          state: { 
            orderNumber: `SE-${Math.floor(Math.random() * 10000)}`,
            total: total,
            isWhatsApp: true
          } 
        });
      }, 500);
    } catch (err) {
      console.error('Order submission error:', err);
      setError('Ocorreu um erro ao processar seu pedido. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (itemCount === 0) {
    return (
      <>
        <Header />
        <main className="checkout-page">
          <div className="checkout-empty">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <h1>Seu carrinho está vazio</h1>
            <p>Adicione produtos ao carrinho para continuar</p>
            <Link to="/products" className="checkout-shop-link">
              Ver Produtos
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="checkout-page">
        <div className="checkout-container">
          <h1 className="checkout-title">Finalizar Compra</h1>

          <div className="checkout-content">
            {/* Checkout Form */}
            <form className="checkout-form" onSubmit={handleSubmit}>
              {/* Contact Information */}
              <section className="form-section">
                <h2 className="section-title">Informações de Contato</h2>
                
                <div className="form-group">
                  <label htmlFor="name">Nome Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Seu nome"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">E-mail *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Telefone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section className="form-section">
                <h2 className="section-title">Endereço de Entrega</h2>

                <div className="form-group">
                  <label htmlFor="address">Endereço *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="Rua, número"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="complement">Complemento</label>
                  <input
                    type="text"
                    id="complement"
                    name="complement"
                    value={formData.complement}
                    onChange={handleChange}
                    placeholder="Apartamento, bloco, etc."
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">Cidade *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      placeholder="Sua cidade"
                    />
                  </div>

                  <div className="form-group form-group-small">
                    <label htmlFor="state">Estado *</label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    >
                      <option value="">UF</option>
                      <option value="AC">AC</option>
                      <option value="AL">AL</option>
                      <option value="AP">AP</option>
                      <option value="AM">AM</option>
                      <option value="BA">BA</option>
                      <option value="CE">CE</option>
                      <option value="DF">DF</option>
                      <option value="ES">ES</option>
                      <option value="GO">GO</option>
                      <option value="MA">MA</option>
                      <option value="MT">MT</option>
                      <option value="MS">MS</option>
                      <option value="MG">MG</option>
                      <option value="PA">PA</option>
                      <option value="PB">PB</option>
                      <option value="PR">PR</option>
                      <option value="PE">PE</option>
                      <option value="PI">PI</option>
                      <option value="RJ">RJ</option>
                      <option value="RN">RN</option>
                      <option value="RS">RS</option>
                      <option value="RO">RO</option>
                      <option value="RR">RR</option>
                      <option value="SC">SC</option>
                      <option value="SP">SP</option>
                      <option value="SE">SE</option>
                      <option value="TO">TO</option>
                    </select>
                  </div>
                </div>

                <div className="form-group form-group-small">
                  <label htmlFor="zipCode">CEP *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    placeholder="00000-000"
                    maxLength={9}
                  />
                </div>
              </section>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processando...' : 'Confirmar Pedido'}
              </button>
            </form>

            {/* Order Summary */}
            <aside className="order-summary">
              <h2 className="summary-title">Resumo do Pedido</h2>

              <div className="summary-items">
                {items.map(item => (
                  <div key={item.id} className="summary-item">
                    <div className="summary-item-image">
                      <div className="summary-item-placeholder">{item.name.charAt(0)}</div>
                      <span className="summary-item-quantity">{item.quantity}</span>
                    </div>
                    <div className="summary-item-details">
                      <p className="summary-item-name">{item.name}</p>
                      <p className="summary-item-price">R$ {(Number(item.price) || 0).toFixed(2)}</p>
                    </div>
                    <p className="summary-item-total">
                      R$ {((Number(item.price) || 0) * (item.quantity || 0)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal</span>
                   <span>R$ {(Number(subtotal) || 0).toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Frete</span>
                  <span>{shipping === 0 ? 'Grátis' : `R$ ${(Number(shipping) || 0).toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="shipping-note">
                    Frete grátis em compras acima de R$ 150
                  </p>
                )}
                <div className="summary-row summary-total">
                  <span>Total</span>
                   <span>R$ {(Number(total) || 0).toFixed(2)}</span>
                </div>
              </div>

              <Link to="/cart" className="edit-cart-link">
                ← Voltar ao carrinho
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CheckoutPage;
