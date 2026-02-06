const express = require('express');
const router = express.Router();

// Função auxiliar para gerar CSV
function generateCSV(users) {
    const headers = [
        'Nome/Razão Social',
        'Nome Fantasia',
        'Email',
        'Telefone',
        'Telefone 2',
        'CPF/CNPJ',
        'Tipo',
        'Cidade',
        'Estado',
        'Endereço',
        'Número',
        'Complemento',
        'Site',
        'Instagram',
        'Data Nascimento',
        'Username'
    ];

    const rows = users.map(user => {
        return [
            user.name || user.companyName || '',
            user.fantasyName || '',
            user.email || '',
            user.phone || '',
            user.phone2 || '',
            user.document || '',
            user.role === 'wholesale' ? 'Lojista' : 'Cliente',
            user.city || '',
            user.state || '',
            user.address || '',
            user.addressNumber || '',
            user.addressComplement || '',
            user.website || '',
            user.instagram || '',
            user.birthdate || '',
            user.username || ''
        ].map(field => `"${field}"`).join(',');
    });

    return [headers.join(','), ...rows].join('\n');
}

// Exportar todos os clientes
router.get('/export/clients', (req, res) => {
    const { filter } = req.query; // all, birthdays, wholesale, retail

    // Buscar usuários do localStorage (simulação - na prática viria do DB)
    let users = [];
    try {
        const storedUsers = req.query.users; // Passar via query ou implementar com DB
        if (storedUsers) {
            users = JSON.parse(decodeURIComponent(storedUsers));
        }
    } catch (err) {
        console.error('Erro ao parsear usuários:', err);
    }

    // Filtrar conforme solicitado
    if (filter === 'birthdays') {
        const today = new Date();
        const month = today.getMonth() + 1;
        users = users.filter(u => {
            if (!u.birthdate) return false;
            const birthMonth = new Date(u.birthdate).getMonth() + 1;
            return birthMonth === month;
        });
    } else if (filter === 'wholesale') {
        users = users.filter(u => u.role === 'wholesale');
    } else if (filter === 'retail') {
        users = users.filter(u => u.role === 'customer');
    }

    // Gerar CSV
    const csv = generateCSV(users);

    const filename = `clientes_${filter || 'todos'}_${new Date().toISOString().split('T')[0]}.csv`;

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
    res.send('\uFEFF' + csv); // BOM para UTF-8
});

// Listar todos os clientes (para dashboard)
router.get('/clients', (req, res) => {
    // Esta rota seria usada pelo frontend para exibir a lista
    // Por enquanto retorna estrutura vazia
    res.json({
        total: 0,
        clients: []
    });
});

// Estatísticas de campanha
router.get('/campaigns/:id/stats', (req, res) => {
    const { id } = req.params;

    // Simulação - em produção viria do DB
    res.json({
        campaign_id: id,
        campaign_name: 'Campanha Exemplo',
        sent: 0,
        opens: 0,
        open_rate: '0%',
        clicks: 0,
        click_rate: '0%'
    });
});

module.exports = router;
