import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.css';

const Cart = () => {
  const {
    items,
    isOpen,
    subtotal,
    shipping,
    total,
    itemCount,
    removeItem,
    updateQuantity,
    clearCart,
    closeCart,
  } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="cart-overlay" onClick={closeCart}></div>

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2 className="cart-title">Carrinho ({itemCount})</h2>
          <button className="cart-close" onClick={closeCart} aria-label="Fechar carrinho">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="cart-empty-text">Seu carrinho está vazio</p>
            <p className="cart-empty-subtext">Descubra nossa coleção</p>
            <button className="cart-shop-button" onClick={closeCart}>
              <Link to="/products">Explorar Produtos</Link>
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    {(() => {
                      const sampleImages = [
                        "/produto-teste.jpg",
                        "/Bolsa-asadelta.jpeg",
                        "/Bolsa-caramelo.jpeg",
                        "/Bolsa-verde.jpeg",
                        "/Bosla-borboleta.jpeg"
                      ];
                      const imgIndex = (parseInt(item.id) || 0) % sampleImages.length;
                      return (
                        <img 
                          src={sampleImages[imgIndex]} 
                          alt={item.name} 
                          className="cart-item-img"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      );
                    })()}
                  </div>
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-designer">{item.designer}</p>
                    <p className="cart-item-price">R$ {(Number(item.price) || 0).toFixed(2)}</p>
                    <div className="cart-item-quantity">
                      <button
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Diminuir quantidade"
                      >
                        −
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Aumentar quantidade"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remover item"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-summary">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>R$ {(Number(subtotal) || 0).toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Frete</span>
                  <span>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="cart-shipping-note">
                    Frete grátis em compras acima de R$ 150
                  </p>
                )}
                <div className="cart-summary-row cart-total">
                  <span>Total</span>
                  <span>R$ {(Number(total) || 0).toFixed(2)}</span>
                </div>
              </div>

              <Link 
                to="/checkout" 
                className="cart-checkout-button"
                onClick={closeCart}
              >
                Finalizar Compra
              </Link>

              <button className="cart-clear-button" onClick={clearCart}>
                Limpar Carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
