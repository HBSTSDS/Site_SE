import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserType } from '../../context/UserTypeContext';
import CreateCampaignModal from '../../components/CreateCampaignModal';
import './AdminNewsletter.css';

const AdminNewsletter = () => {
  const navigate = useNavigate();
  const { user } = useUserType();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clients, setClients] = useState([]);
  const [stats, setStats] = useState({
    totalSubscribers: 0,
    campaignsSent: 0,
    avgOpenRate: 0,
    avgClickRate: 0
  });
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    loadClients();
    loadStats();
    loadCampaigns();
  }, []);

  const loadClients = () => {
    const storedUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
    const users = storedUsers.filter(u => u.username !== 'ADM13');
    setClients(users);
  };

  const loadStats = () => {
    const storedUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
    const users = storedUsers.filter(u => u.username !== 'ADM13');
    
    setStats({
      totalSubscribers: users.length,
      campaignsSent: campaigns.length,
      avgOpenRate: 0,
      avgClickRate: 0
    });
  };

  const loadCampaigns = () => {
    const storedCampaigns = JSON.parse(localStorage.getItem('email_campaigns') || '[]');
    
    // Se não houver campanhas, mostrar exemplos
    if (storedCampaigns.length === 0) {
      const exampleCampaigns = [
        {
          id: 'example_1',
          name: 'Aniversariantes de Fevereiro',
          createdAt: '2026-02-05T10:00:00',
          stats: { sent: 12, opened: 7, clicked: 3 }
        },
        {
          id: 'example_2',
          name: 'Promoção de Carnaval',
          createdAt: '2026-02-01T14:30:00',
          stats: { sent: 50, opened: 28, clicked: 12 }
        }
      ];
      setCampaigns(exampleCampaigns);
    } else {
      setCampaigns(storedCampaigns);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateRate = (value, total) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(1);
  };

  return (
    <div className="admin-newsletter">
      <div className="admin-header">
        <div className="header-top">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Voltar
          </button>
        </div>
        <div className="header-title-row">
          <div>
            <h1>Newsletter & Campanhas</h1>
            <p>Gerencie suas campanhas de e-mail marketing</p>
          </div>
          <button className="btn-create-campaign" onClick={() => setIsModalOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Criar Campanha
          </button>
        </div>
      </div>

      <div className="stats-section">
        <h2>Estatísticas Gerais</h2>
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="stat-value">{stats.totalSubscribers}</div>
            <div className="stat-name">Total de Inscritos</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="stat-value">{campaigns.length}</div>
            <div className="stat-name">Campanhas Enviadas</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </div>
            <div className="stat-value">
              {campaigns.length > 0
                ? calculateRate(
                    campaigns.reduce((sum, c) => sum + c.opens, 0),
                    campaigns.reduce((sum, c) => sum + c.total_sent, 0)
                  )
                : 0}%
            </div>
            <div className="stat-name">Taxa Média de Abertura</div>
          </div>
          <div className="stat-box">
            <div className="stat-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"></path>
                <path d="M13 13l6 6"></path>
              </svg>
            </div>
            <div className="stat-value">
              {campaigns.length > 0
                ? calculateRate(
                    campaigns.reduce((sum, c) => sum + c.clicks, 0),
                    campaigns.reduce((sum, c) => sum + c.total_sent, 0)
                  )
                : 0}%
            </div>
            <div className="stat-name">Taxa Média de Clique</div>
          </div>
        </div>
      </div>

      <div className="info-box">
        <h3>Como Usar o Sistema de Newsletter</h3>
        <ol>
          <li>Vá para <strong>Gerenciar Clientes</strong> e exporte o CSV com os destinatários</li>
          <li>Use seu script Python para enviar os e-mails</li>
          <li>Inclua os links de rastreamento nos e-mails:
            <ul>
              <li><code>{'http://localhost:3001/api/track/open?campaign=ID&user=USER_ID&token=TOKEN'}</code> (pixel de abertura)</li>
              <li><code>{'http://localhost:3001/api/track/click?campaign=ID&user=USER_ID&url=DESTINO&token=TOKEN'}</code> (link rastreado)</li>
            </ul>
          </li>
          <li>As estatísticas serão registradas automaticamente!</li>
        </ol>
      </div>

      <div className="campaigns-section">
        <div className="section-header">
          <h2>Histórico de Campanhas</h2>
        </div>

        {campaigns.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">—</div>
            <h3>Nenhuma campanha enviada ainda</h3>
            <p>Suas campanhas aparecerão aqui após o primeiro envio</p>
          </div>
        ) : (
          <div className="campaigns-list">
            {campaigns.map(campaign => (
              <div key={campaign.id} className="campaign-card">
                <div className="campaign-header">
                  <h3>{campaign.name}</h3>
                  <span className="campaign-date">{formatDate(campaign.createdAt || campaign.sent_at)}</span>
                </div>
                <div className="campaign-stats">
                  <div className="mini-stat">
                    <span className="label">Enviados:</span>
                    <span className="value">{campaign.stats?.sent || campaign.total_sent}</span>
                  </div>
                  <div className="mini-stat">
                    <span className="label">Aberturas:</span>
                    <span className="value">
                      {campaign.stats?.opened || campaign.opens || 0} ({calculateRate(campaign.stats?.opened || campaign.opens || 0, campaign.stats?.sent || campaign.total_sent)}%)
                    </span>
                  </div>
                  <div className="mini-stat">
                    <span className="label">Cliques:</span>
                    <span className="value">
                      {campaign.stats?.clicked || campaign.clicks || 0} ({calculateRate(campaign.stats?.clicked || campaign.clicks || 0, campaign.stats?.sent || campaign.total_sent)}%)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CreateCampaignModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          loadCampaigns(); // Recarrega campanhas após fechar modal
        }}
        clients={clients}
      />
    </div>
  );
};

export default AdminNewsletter;

