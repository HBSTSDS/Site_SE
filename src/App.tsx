import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { UserTypeProvider } from './context/UserTypeContext';
import Cart from './components/Cart';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import CollectionPage from './pages/CollectionPage';
import CheckoutPage from './pages/CheckoutPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import AccountPage from './pages/AccountPage';
import AboutPage from './pages/AboutPage';
import ResellerPage from './pages/ResellerPage';
import PolicyPage from './pages/PolicyPage';
import WarrantyPage from './pages/WarrantyPage';
import PrivacyPage from './pages/PrivacyPage';
import GuaranteePage from './pages/GuaranteePage';
import AdminClients from './pages/AdminClients';
import AdminNewsletter from './pages/AdminNewsletter';
import './App.css';

function App() {
  return (
    <UserTypeProvider>
      <CartProvider>
        <Router>
          <div className="app">
            <Cart />
            <Routes>
              {/* Main Routes */}
              <Route path="/" element={<HomePage />} />
              
              {/* Collection Routes */}
              <Route path="/colecao/:slug" element={<CollectionPage />} />
              <Route path="/colecoes" element={<ProductsPage />} />
              
              {/* Product Routes */}
              <Route path="/produtos" element={<ProductsPage />} />
              <Route path="/produtos/:type" element={<ProductsPage />} />
              <Route path="/produto/:id" element={<ProductPage />} />
              
              {/* Checkout Routes */}
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
              <Route path="/cart" element={<CheckoutPage />} />
              
              {/* Account Routes */}
              <Route path="/account" element={<AccountPage />} />
              <Route path="/login" element={<AccountPage />} />
              
              {/* Info Pages */}
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/seja-um-revendedor" element={<ResellerPage />} />
              <Route path="/politicas" element={<PolicyPage />} />
              <Route path="/garantia" element={<WarrantyPage />} />
              <Route path="/seguranca-privacidade" element={<PrivacyPage />} />
              <Route path="/garantias" element={<GuaranteePage />} />
              
              {/* Admin Routes */}
              <Route path="/admin/clientes" element={<AdminClients />} />
              <Route path="/admin/newsletter" element={<AdminNewsletter />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </UserTypeProvider>
  );
}

export default App;
