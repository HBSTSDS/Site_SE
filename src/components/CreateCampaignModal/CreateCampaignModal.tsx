import { useState } from 'react';
import './CreateCampaignModal.css';

const CreateCampaignModal = ({ isOpen, onClose, clients }) => {
  const [formData, setFormData] = useState({
    campaignName: '',
    subject: '',
    recipientFilter: 'all', // all, retailers, customers, birthdays
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const getFilteredRecipients = () => {
    if (!clients || clients.length === 0) return [];

    const today = new Date();
    const currentMonth = today.getMonth() + 1;

    switch (formData.recipientFilter) {
      case 'retailers':
        return clients.filter(c => c.role === 'wholesale');
      
      case 'customers':
        return clients.filter(c => c.role !== 'wholesale');
      
      case 'birthdays':
        return clients.filter(c => {
          if (!c.birthdate) return false;
          const birthMonth = new Date(c.birthdate).getMonth() + 1;
          return birthMonth === currentMonth;
        });
      
      default: // 'all'
        return clients;
    }
  };

  const handleCreateCampaign = () => {
    const recipients = getFilteredRecipients();
    const campaignId = `camp_${Date.now()}`;
    
    const campaign = {
      id: campaignId,
      name: formData.campaignName,
      subject: formData.subject,
      recipientFilter: formData.recipientFilter,
      recipients: recipients,
      createdAt: new Date().toISOString(),
      stats: {
        sent: recipients.length,
        opened: 0,
        clicked: 0,
      }
    };

    // Salvar campanha no localStorage
    const campaigns = JSON.parse(localStorage.getItem('email_campaigns') || '[]');
    campaigns.push(campaign);
    localStorage.setItem('email_campaigns', JSON.stringify(campaigns));

    // Gerar CSV
    generateCSV(recipients, campaignId);

    // Mostrar instruções
    alert(
      `Campanha "${formData.campaignName}" criada com sucesso!\n\n` +
      `ID: ${campaignId}\n` +
      `Destinatários: ${recipients.length}\n\n` +
      `Arquivo CSV gerado: campaign_${campaignId}.csv\n\n` +
      `Para enviar os emails, execute:\n` +
      `python send_emails.py --campaign ${campaignId}`
    );

    onClose();
    setFormData({ campaignName: '', subject: '', recipientFilter: 'all' });
  };

  const generateCSV = (recipients, campaignId) => {
    // Cabeçalho do CSV
    let csvContent = "Nome,Email\n";
    
    // Adicionar cada destinatário
    recipients.forEach(recipient => {
      const name = recipient.name || 'Cliente';
      const email = recipient.email;
      csvContent += `${name},${email}\n`;
    });

    // Criar blob e fazer download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `campaign_${campaignId}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const recipients = getFilteredRecipients();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="campaign-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Criar Nova Campanha</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="campaignName">Nome da Campanha</label>
            <input
              type="text"
              id="campaignName"
              name="campaignName"
              value={formData.campaignName}
              onChange={handleChange}
              placeholder="Ex: Promoção de Carnaval"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Assunto do Email</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Ex: Oferta Especial - Não Perca!"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="recipientFilter">Destinatários</label>
            <select
              id="recipientFilter"
              name="recipientFilter"
              value={formData.recipientFilter}
              onChange={handleChange}
            >
              <option value="all">Todos os Clientes ({clients?.length || 0})</option>
              <option value="retailers">
                Apenas Lojistas ({clients?.filter(c => c.role === 'wholesale').length || 0})
              </option>
              <option value="customers">
                Apenas Clientes ({clients?.filter(c => c.role !== 'wholesale').length || 0})
              </option>
              <option value="birthdays">
                Aniversariantes do Mês ({clients?.filter(c => {
                  if (!c.birthdate) return false;
                  const birthMonth = new Date(c.birthdate).getMonth() + 1;
                  return birthMonth === (new Date().getMonth() + 1);
                }).length || 0})
              </option>
            </select>
          </div>

          <div className="recipients-preview">
            <p className="preview-label">
              <strong>{recipients.length}</strong> destinatário(s) selecionado(s)
            </p>
            {recipients.length > 0 && (
              <div className="recipients-list">
                {recipients.slice(0, 5).map((r, idx) => (
                  <div key={idx} className="recipient-item">
                    <span>{r.name}</span>
                    <span className="recipient-email">{r.email}</span>
                  </div>
                ))}
                {recipients.length > 5 && (
                  <p className="more-recipients">
                    + {recipients.length - 5} mais...
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button 
            className="btn-create" 
            onClick={handleCreateCampaign}
            disabled={!formData.campaignName || !formData.subject || recipients.length === 0}
          >
            Criar Campanha
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaignModal;
