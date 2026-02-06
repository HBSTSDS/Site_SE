import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserType } from '../../context/UserTypeContext';
import './AdminClients.css';

const AdminClients = () => {
  const navigate = useNavigate();
  const { user } = useUserType();
  const [clients, setClients] = useState([]);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    retail: 0,
    wholesale: 0,
    birthdays: 0
  });

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = () => {
    // Carregar usuários do localStorage
    const storedUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
    
    // Filtrar apenas usuários (não admin)
    const users = storedUsers.filter(u => u.username !== 'ADM13');
    
    setClients(users);
    
    // Calcular estatísticas
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    
    setStats({
      total: users.length,
      retail: users.filter(u => u.role === 'customer').length,
      wholesale: users.filter(u => u.role === 'wholesale').length,
      birthdays: users.filter(u => {
        if (!u.birthdate) return false;
        const birthMonth = new Date(u.birthdate).getMonth() + 1;
        return birthMonth === currentMonth;
      }).length
    });
  };

  const getFilteredClients = () => {
    if (filter === 'all') return clients;
    if (filter === 'retail') return clients.filter(c => c.role === 'customer');
    if (filter === 'wholesale') return clients.filter(c => c.role === 'wholesale');
    if (filter === 'birthdays') {
      const today = new Date();
      const currentMonth = today.getMonth() + 1;
      return clients.filter(c => {
        if (!c.birthdate) return false;
        const birthMonth = new Date(c.birthdate).getMonth() + 1;
        return birthMonth === currentMonth;
      });
    }
    return clients;
  };

  const handleExport = (exportFilter) => {
    const filteredClients = exportFilter === 'all' ? clients : getFilteredClients();
    const usersParam = encodeURIComponent(JSON.stringify(filteredClients));
    
    // Download CSV via API
    window.open(`http://localhost:3001/api/admin/export/clients?filter=${exportFilter}&users=${usersParam}`, '_blank');
  };

  const filteredClients = getFilteredClients();

  return (
    <div className="admin-clients">
      <div className="admin-header">
        <div className="header-top">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Voltar
          </button>
        </div>
        <h1>Gerenciar Clientes</h1>
        <p>Visualize, filtre e exporte sua base de clientes</p>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total de Clientes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.retail}</div>
          <div className="stat-label">Clientes Varejo</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.wholesale}</div>
          <div className="stat-label">Lojistas</div>
        </div>
        <div className="stat-card highlight">
          <div className="stat-number">{stats.birthdays}</div>
          <div className="stat-label">Aniversariantes do Mês</div>
        </div>
      </div>

      <div className="actions-bar">
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            Todos ({clients.length})
          </button>
          <button 
            className={filter === 'retail' ? 'active' : ''} 
            onClick={() => setFilter('retail')}
          >
            Varejo ({stats.retail})
          </button>
          <button 
            className={filter === 'wholesale' ? 'active' : ''} 
            onClick={() => setFilter('wholesale')}
          >
            Lojistas ({stats.wholesale})
          </button>
          <button 
            className={filter === 'birthdays' ? 'active' : ''} 
            onClick={() => setFilter('birthdays')}
          >
            Aniversariantes ({stats.birthdays})
          </button>
        </div>

        <div className="export-buttons">
          <button className="btn-export" onClick={() => handleExport(filter)}>
            Exportar Filtrados ({filteredClients.length})
          </button>
          <button className="btn-export primary" onClick={() => handleExport('all')}>
            Exportar Todos
          </button>
        </div>
      </div>

      <div className="clients-table">
        <table>
          <thead>
            <tr>
              <th>Nome / Razão Social</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Tipo</th>
              <th>Cidade/UF</th>
              <th>Aniversário</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  Nenhum cliente encontrado
                </td>
              </tr>
            ) : (
              filteredClients.map((client, index) => (
                <tr key={index}>
                  <td>
                    <strong>{client.name || client.fantasyName || client.companyName || '-'}</strong>
                    {client.fantasyName && client.companyName && (
                      <div className="subtitle">{client.companyName}</div>
                    )}
                  </td>
                  <td>{client.email || '-'}</td>
                  <td>{client.phone || '-'}</td>
                  <td>
                    <span className={`badge ${client.role === 'wholesale' ? 'wholesale' : 'retail'}`}>
                      {client.role === 'wholesale' ? 'Lojista' : 'Varejo'}
                    </span>
                  </td>
                  <td>{client.city && client.state ? `${client.city}/${client.state}` : '-'}</td>
                  <td>
                    {client.birthdate ? new Date(client.birthdate).toLocaleDateString('pt-BR') : '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminClients;
