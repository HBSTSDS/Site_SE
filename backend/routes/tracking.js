const express = require('express');
const router = express.Router();

// Armazenamento em memória para estatísticas (pode ser migrado para DB depois)
let emailStats = [];
let emailCampaigns = [];

// Rastreamento de aberturas (pixel invisível)
router.get('/open', (req, res) => {
    const { campaign, user, token } = req.query;

    // Registrar abertura
    emailStats.push({
        id: emailStats.length + 1,
        campaign_id: campaign,
        user_id: user,
        action: 'open',
        timestamp: new Date().toISOString(),
        ip: req.ip,
        user_agent: req.headers['user-agent']
    });

    console.log(`📧 Abertura registrada - Campanha: ${campaign}, Usuário: ${user}`);

    // Retornar pixel transparente 1x1 (GIF)
    const pixel = Buffer.from(
        'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
        'base64'
    );

    res.writeHead(200, {
        'Content-Type': 'image/gif',
        'Content-Length': pixel.length,
        'Cache-Control': 'no-cache, no-store, must-revalidate'
    });
    res.end(pixel);
});

// Rastreamento de cliques
router.get('/click', (req, res) => {
    const { campaign, user, url, token } = req.query;

    // Registrar clique
    emailStats.push({
        id: emailStats.length + 1,
        campaign_id: campaign,
        user_id: user,
        action: 'click',
        destination_url: url,
        timestamp: new Date().toISOString(),
        ip: req.ip,
        user_agent: req.headers['user-agent']
    });

    console.log(`🖱️ Clique registrado - Campanha: ${campaign}, Usuário: ${user}, URL: ${url}`);

    // Redirecionar para o destino real
    res.redirect(url || '/');
});

// Obter estatísticas (para uso interno/admin)
router.get('/stats', (req, res) => {
    res.json({
        total_events: emailStats.length,
        stats: emailStats
    });
});

// Limpar estatísticas (apenas para testes)
router.delete('/stats', (req, res) => {
    emailStats = [];
    res.json({ message: 'Estatísticas limpas' });
});

module.exports = router;
