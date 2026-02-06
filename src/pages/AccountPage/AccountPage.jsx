import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserType } from '../../context/UserTypeContext';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './AccountPage.css';

const AccountPage = () => {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, user, logout } = useUserType();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState('customer'); // 'customer' or 'wholesale'
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    phone: '',
    document: '', // CPF ou CNPJ
    city: '',
    state: '',
    birthdate: '',
    
    // Para clientes individuais
    name: '',
    
    // Para lojistas
    fantasyName: '',      // Nome Fantasia (obrigatório se lojista)
    companyName: '',      // Razão Social (obrigatório se lojista)
    address: '',          // Endereço (opcional)
    addressNumber: '',    // Número (opcional)
    addressComplement: '',// Complemento (opcional)
    phone2: '',           // Telefone 2 (opcional)
    website: '',          // Site (opcional)
    instagram: '',        // Instagram (opcional)
  });

  // Estados para validação visual
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Estados para API do IBGE
  const [ufs, setUfs] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);

  // Carregar UFs do IBGE
  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome')
      .then(res => res.json())
      .then(data => setUfs(data))
      .catch(err => console.error('Erro ao buscar UFs:', err));
  }, []);

  // Carregar Cidades quando UF muda
  useEffect(() => {
    if (formData.state) {
      setLoadingCities(true);
      fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${formData.state}/municipios?orderBy=nome`)
        .then(res => res.json())
        .then(data => {
          setCities(data);
          setLoadingCities(false);
        })
        .catch(err => {
          console.error('Erro ao buscar cidades:', err);
          setLoadingCities(false);
        });
    } else {
      setCities([]);
    }
  }, [formData.state]);

  // Funções de Máscara
  const maskCPF = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const maskCNPJ = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const maskPhone = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const validateField = (name, value) => {
    let error = null;

    if (!value && name !== 'username') { // Username pode ser opcional se for login, mas aqui tratamos geral
       // Ajuste fino: campos obrigatórios apenas no cadastro
       if (!isLogin) {
         error = 'Campo obrigatório';
       }
    }

    if (name === 'username' && value) {
      if (value.length < 4) {
        error = 'Mínimo de 4 caracteres';
      }
    }

    if (name === 'fantasyName' && value && userRole === 'wholesale') {
      if (value.trim().length < 3) {
        error = 'Nome fantasia muito curto';
      }
    }

    if (name === 'companyName' && value && userRole === 'wholesale') {
      if (value.trim().length < 3) {
        error = 'Razão social muito curta';
      }
    }

    if (name === 'website' && value) {
      const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (!urlRegex.test(value)) {
        error = 'URL inválida';
      }
    }

    if (name === 'instagram' && value) {
      // Remove @ se tiver
      const cleanHandle = value.replace('@', '');
      if (cleanHandle.length < 3) {
        error = 'Handle inválido';
      }
    }

    if (name === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = 'E-mail inválido';
      }
    }

    if (name === 'name' && value) {
      if (value.trim().split(/\s+/).length < 2) {
        error = 'Digite seu nome completo (nome e sobrenome)';
      }
    }

    if (name === 'document' && value) {
      const cleanValue = value.replace(/\D/g, '');
      if (userRole === 'customer') {
        if (cleanValue.length < 11) error = 'CPF incompleto';
      } else {
        if (cleanValue.length < 14) error = 'CNPJ incompleto';
      }
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Aplica máscaras
    if (name === 'document') {
      newValue = userRole === 'customer' ? maskCPF(value) : maskCNPJ(value);
    } else if (name === 'phone' || name === 'phone2') {
      newValue = maskPhone(value);
    }

    setFormData(prev => {
      const updated = { ...prev, [name]: newValue };
      // Limpa cidade se trocar estado
      if (name === 'state') {
        updated.city = '';
      }
      return updated;
    });

    // Valida em tempo real se o campo já foi tocado ou se há erro prévio
    if (touched[name] || errors[name]) {
      const error = validateField(name, newValue);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Não valida username/senha no login via onBlur visualmente para não ficar vermelho antes de tentar
    if (isLogin && (name === 'username' || name === 'password')) return;

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    // Validação completa antes do envio
    const newErrors = {};
    let hasError = false;

    // Valida campos relevantes ao contexto (Login ou Cadastro)
    const fieldsToValidate = isLogin 
      ? ['username', 'password']
      : userRole === 'wholesale'
        ? ['fantasyName', 'companyName', 'birthdate', 'username', 'email', 'phone', 'document', 'city', 'state', 'password', 'confirmPassword']
        : ['name', 'birthdate', 'username', 'email', 'phone', 'document', 'city', 'state', 'password', 'confirmPassword'];

    fieldsToValidate.forEach(field => {
      const error = validateField(field, formData[field]);
      if (field === 'confirmPassword' && !isLogin) {
         if (formData.password !== formData.confirmPassword) {
           newErrors.confirmPassword = 'As senhas não coincidem';
           hasError = true;
         }
      } else if (error) {
        newErrors[field] = error;
        hasError = true;
      } else if (!formData[field]) {
        newErrors[field] = 'Campo obrigatório';
        hasError = true;
      }
    });

    setErrors(newErrors);
    setTouched(fieldsToValidate.reduce((acc, curr) => ({ ...acc, [curr]: true }), {}));

    if (hasError) {
      return;
    }

    if (isLogin) {
      const result = login(formData.username, formData.password);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.message);
      }
    } else {
      // Simulation of registration
      if (formData.password !== formData.confirmPassword) {
        setError('As senhas não coincidem');
        return;
      }

      // Processamento do Registro
      const result = register({
        username: formData.username,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: userRole,
        details: {
          phone: formData.phone,
          document: formData.document,
          city: formData.city,
          state: formData.state
        }
      });

      if (result.success) {
        // Redireciona ou apenas atualiza o estado (o contexto já atualiza auth)
        alert(`Conta criada com sucesso como ${userRole === 'wholesale' ? 'Lojista' : 'Cliente'}!`);
        navigate('/');
      } else {
        setError(result.message);
      }
    }
  };

  if (isAuthenticated) {
    return (
      <>
        <Header />
        <main className="account-page">
          <div className="account-container profile-container">
            <h1 className="account-title">Minha Conta</h1>
            <div className="profile-info">
              <div className="profile-avatar">
                {user.name?.charAt(0) || 'U'}
              </div>
              <div className="profile-details">
                <h2>Olá, {user.name}</h2>
                <p>E-mail: {user.email || user.username}</p>
                <div className="profile-badges">
                  <span className={`badge ${user.role === 'wholesale' ? 'badge-wholesale' : 'badge-customer'}`}>
                    {user.role === 'wholesale' ? '🏛️ Lojista' : '🛍️ Cliente'}
                  </span>
                </div>
              </div>
            </div>
            <div className="profile-actions">
              <Link to="/orders" className="profile-link">Ver Meus Pedidos</Link>
              <button onClick={logout} className="logout-button">Sair da Conta</button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="account-page">
        <div className="account-container">
          <h1 className="account-title">
            {isLogin ? 'Entrar' : 'Criar Conta'}
          </h1>

          <form className="account-form" onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            {!isLogin && (
              <div className="role-selector">
                <button 
                  type="button" 
                  className={`role-btn ${userRole === 'customer' ? 'active' : ''}`}
                  onClick={() => {
                    setUserRole('customer');
                    setFormData(prev => ({ ...prev, document: '' })); // Limpa documento pois máscara muda
                    setErrors(prev => ({ ...prev, document: null }));
                  }}
                >
                  Cliente (CPF)
                </button>
                <button 
                  type="button" 
                  className={`role-btn ${userRole === 'wholesale' ? 'active' : ''}`}
                  onClick={() => {
                    setUserRole('wholesale');
                    setFormData(prev => ({ ...prev, document: '' }));
                    setErrors(prev => ({ ...prev, document: null }));
                  }}
                >
                  Lojista (CNPJ)
                </button>
              </div>
            )}


            {/* CAMPOS PARA CLIENTE INDIVIDUAL */}
            {!isLogin && userRole === 'customer' && (
              <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name ? 'input-error' : ''}
                  required
                  placeholder="Seu nome e sobrenome"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
            )}

            {/* SEÇÃO: DADOS DA EMPRESA (LOJISTAS) */}
            {!isLogin && userRole === 'wholesale' && (
              <div className="form-section">
                <div className="form-section-title">📋 Dados da Empresa</div>
                
                <div className="form-group">
                  <label htmlFor="fantasyName">Nome Fantasia</label>
                  <input
                    type="text"
                    id="fantasyName"
                    name="fantasyName"
                    value={formData.fantasyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.fantasyName ? 'input-error' : ''}
                    required
                    placeholder="Nome comercial da sua loja"
                  />
                  {errors.fantasyName && <span className="error-text">{errors.fantasyName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="companyName">Razão Social</label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.companyName ? 'input-error' : ''}
                    required
                    placeholder="Nome jurídico da empresa"
                  />
                  {errors.companyName && <span className="error-text">{errors.companyName}</span>}
                </div>
              </div>
            )}


            {!isLogin && (
              <div className="form-group">
                <label htmlFor="birthdate">Data de Nascimento</label>
                <input
                  type="date"
                  id="birthdate"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.birthdate ? 'input-error' : ''}
                  required
                />
                {errors.birthdate && <span className="error-text">{errors.birthdate}</span>}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username">{isLogin ? 'Usuário ou E-mail' : 'Escolha um Usuário'}</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.username ? 'input-error' : ''}
                required
                placeholder={isLogin ? "Ex: ADM13 ou seu@email.com" : "Ex: joaosilva"}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            {!isLogin && (
              <>
                <div className="form-group">
                  <label htmlFor="email">E-mail de Contato</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.email ? 'input-error' : ''}
                    required
                    placeholder="seu@email.com"
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="document">{userRole === 'customer' ? 'CPF' : 'CNPJ'}</label>
                    <input
                      type="text"
                      id="document"
                      name="document"
                      value={formData.document}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={errors.document ? 'input-error' : ''}
                      required
                      placeholder={userRole === 'customer' ? "000.000.000-00" : "00.000.000/0000-00"}
                      maxLength={userRole === 'customer' ? 14 : 18}
                    />
                    {errors.document && <span className="error-text">{errors.document}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Telefone / WhatsApp</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={errors.phone ? 'input-error' : ''}
                      required
                      placeholder="(00) 00000-0000"
                      maxLength={15}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                {/* SEÇÃO: ENDEREÇO (LOJISTAS - OPCIONAL) */}
                {userRole === 'wholesale' && (
                  <div className="form-section">
                    <div className="form-section-title">📍 Endereço da Loja (Opcional)</div>
                    
                    <div className="form-row">
                      <div className="form-group" style={{ flex: 3 }}>
                        <label htmlFor="address" className="optional-label">Rua/Avenida</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={errors.address ? 'input-error' : ''}
                          placeholder="R. Exemplo, Av. Principal..."
                        />
                        {errors.address && <span className="error-text">{errors.address}</span>}
                      </div>
                      <div className="form-group" style={{ flex: 1 }}>
                        <label htmlFor="addressNumber" className="optional-label">Número</label>
                        <input
                          type="text"
                          id="addressNumber"
                          name="addressNumber"
                          value={formData.addressNumber}
                          onChange={handleChange}
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="addressComplement" className="optional-label">Complemento</label>
                      <input
                        type="text"
                        id="addressComplement"
                        name="addressComplement"
                        value={formData.addressComplement}
                        onChange={handleChange}
                        placeholder="Loja A, Sala 201, ..."
                      />
                    </div>
                  </div>
                )}

                {/* SEÇÃO: CONTATO ADICIONAL (LOJISTAS - OPCIONAL) */}
                {userRole === 'wholesale' && (
                  <div className="form-section">
                    <div className="form-section-title">📞 Contato Adicional (Opcional)</div>
                    
                    <div className="form-group">
                      <label htmlFor="phone2" className="optional-label">Telefone 2 / WhatsApp Business</label>
                      <input
                        type="tel"
                        id="phone2"
                        name="phone2"
                        value={formData.phone2}
                        onChange={handleChange}
                        placeholder="(00) 00000-0000"
                        maxLength={15}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="website" className="optional-label">Site da Loja</label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.website ? 'input-error' : ''}
                        placeholder="https://www.minhaloja.com.br"
                      />
                      {errors.website && <span className="error-text">{errors.website}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="instagram" className="optional-label">Instagram</label>
                      <input
                        type="text"
                        id="instagram"
                        name="instagram"
                        value={formData.instagram}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={errors.instagram ? 'input-error' : ''}
                        placeholder="@minhaloja ou instagram.com/minhaloja"
                      />
                      {errors.instagram && <span className="error-text">{errors.instagram}</span>}
                    </div>
                  </div>
                )}


                <div className="form-row">
                  <div className="form-group" style={{ flex: 1 }}>
                    <label htmlFor="state">Estado</label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={errors.state ? 'input-error' : ''}
                      required
                    >
                      <option value="">Selecione o Estado</option>
                      {ufs.map(uf => (
                        <option key={uf.id} value={uf.sigla}>{uf.sigla} - {uf.nome}</option>
                      ))}
                    </select>
                    {errors.state && <span className="error-text">{errors.state}</span>}
                  </div>
                  
                  <div className="form-group" style={{ flex: 2 }}>
                    <label htmlFor="city">Cidade</label>
                    <select
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={errors.city ? 'input-error' : ''}
                      required
                      disabled={!formData.state || loadingCities}
                    >
                      <option value="">{loadingCities ? 'Carregando...' : 'Selecione a Cidade'}</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.nome}>{city.nome}</option>
                      ))}
                    </select>
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.password ? 'input-error' : ''}
                required
                placeholder="Sua senha"
                minLength={4}
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar Senha</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.confirmPassword ? 'input-error' : ''}
                  required
                  placeholder="Confirme sua senha"
                  minLength={4}
                />
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
            )}

            {isLogin && (
              <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: '#666', textAlign: 'right' }}>
                Esqueceu sua senha?
              </Link>
            )}

            <button type="submit" className="submit-button">
              {isLogin ? 'Entrar' : 'Cadastrar e Finalizar'}
            </button>
          </form>

          <div className="account-toggle">
            <p>
              {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
              <button 
                type="button"
                className="toggle-button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                  setTouched({});
                  setError(null);
                }}
              >
                {isLogin ? 'Criar conta' : 'Entrar'}
              </button>
            </p>
          </div>

          <div className="account-benefits">
            <h3>Benefícios de ter uma conta</h3>
            <ul>
              <li>Acompanhe seus pedidos</li>
              <li>Salve endereços de entrega</li>
              <li>Acesse ofertas exclusivas</li>
              <li>Lista de desejos personalizada</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AccountPage;
