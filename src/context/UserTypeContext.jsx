import { createContext, useContext, useState, useEffect } from 'react';

const UserTypeContext = createContext();

export const USER_TYPES = {
  RETAIL: 'retail',      // Cliente - Varejo
  WHOLESALE: 'wholesale', // Lojista - Atacado
};

export function UserTypeProvider({ children }) {
  const [userType, setUserType] = useState(() => {
    const saved = localStorage.getItem('souvenir_user_type');
    return saved || USER_TYPES.RETAIL;
  });

  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('souvenir_auth');
    return saved ? JSON.parse(saved) : { isAuthenticated: false, user: null };
  });

  useEffect(() => {
    localStorage.setItem('souvenir_user_type', userType);
  }, [userType]);

  useEffect(() => {
    localStorage.setItem('souvenir_auth', JSON.stringify(auth));
  }, [auth]);

  const login = (username, password) => {
    // Simulação de autenticação com os dados solicitados pelo usuário
    if (username === 'ADM13' && password === '1234') {
      const adminUser = { name: 'Administrador 13', username: 'ADM13', role: 'wholesale' };
      setAuth({
        isAuthenticated: true,
        user: adminUser
      });
      // Ao logar como ADM, ativa o modo atacado automaticamente
      setUserType(USER_TYPES.WHOLESALE);
      return { success: true };
    }
    
    // Tentar login com dados salvos no localStorage (simulação de persistência simples)
    const storedUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
    const foundUser = storedUsers.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      setAuth({
        isAuthenticated: true,
        user: foundUser
      });
      setUserType(foundUser.role === 'wholesale' ? USER_TYPES.WHOLESALE : USER_TYPES.RETAIL);
      return { success: true };
    }

    return { success: false, message: 'Usuário ou senha inválidos' };
  };

  const register = (userData) => {
    // Simulação de registro
    const newUser = {
      ...userData,
      // Garante que role esteja correto para o sistema
      role: userData.role === 'wholesale' ? 'wholesale' : 'customer' 
    };

    // Salva no "banco de dados" local simulado
    const storedUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
    
    // Verifica duplicidade simples
    if (storedUsers.some(u => u.username === newUser.username)) {
      return { success: false, message: 'Nome de usuário já existe' };
    }

    storedUsers.push(newUser);
    localStorage.setItem('souvenir_users_db', JSON.stringify(storedUsers));

    // Loga o usuário automaticamente
    setAuth({
      isAuthenticated: true,
      user: newUser
    });
    
    // Define o tipo de visualização de preço
    setUserType(newUser.role === 'wholesale' ? USER_TYPES.WHOLESALE : USER_TYPES.RETAIL);
    
    return { success: true };
  };

  const logout = () => {
    setAuth({ isAuthenticated: false, user: null });
    setUserType(USER_TYPES.RETAIL);
  };

  const toggleUserType = () => {
    setUserType(current => {
      const next = current === USER_TYPES.RETAIL ? USER_TYPES.WHOLESALE : USER_TYPES.RETAIL;
      // Se tentar ir para atacado sem estar logado, bloqueia (ou poderíamos redirecionar)
      if (next === USER_TYPES.WHOLESALE && !auth.isAuthenticated) {
        return USER_TYPES.RETAIL;
      }
      return next;
    });
  };

  const isWholesale = userType === USER_TYPES.WHOLESALE;
  const isRetail = userType === USER_TYPES.RETAIL;
  const getPrice = (product) => {
    if (!product) return 0;
    const price = isWholesale 
      ? (product.priceWholesale || product.price || 0)
      : (product.priceRetail || product.price || 0);
    
    return Number(price) || 0;
  };

  const value = {
    userType,
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    setUserType,
    toggleUserType,
    isWholesale,
    isRetail,
    getPrice,
    login,
    register,
    logout,
  };

  return (
    <UserTypeContext.Provider value={value}>
      {children}
    </UserTypeContext.Provider>
  );
}

export function useUserType() {
  const context = useContext(UserTypeContext);
  if (!context) {
    throw new Error('useUserType must be used within a UserTypeProvider');
  }
  return context;
}
