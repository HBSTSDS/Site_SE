// Coleções - Temas de pontos turísticos
const collections = [
    {
        id: 1,
        slug: 'cristo-redentor',
        name: 'Cristo Redentor',
        description: 'Souvenirs inspirados no monumento mais famoso do Brasil, uma das Sete Maravilhas do Mundo Moderno.',
        image: '/logo-cristo.jpeg',
        city: 'Rio de Janeiro',
        productCount: 0, // Will be calculated
    },
    {
        id: 2,
        slug: 'maracana',
        name: 'Maracanã',
        description: 'Produtos para os apaixonados por futebol, inspirados no templo do futebol brasileiro.',
        image: '/images/collections/maracana.jpg',
        city: 'Rio de Janeiro',
        productCount: 0,
    },
    {
        id: 3,
        slug: 'rio-de-janeiro',
        name: 'Rio de Janeiro',
        description: 'A cidade maravilhosa em cada detalhe - praias, morros e a energia carioca.',
        image: '/images/collections/rio-de-janeiro.jpg',
        city: 'Rio de Janeiro',
        productCount: 0,
    },
    {
        id: 4,
        slug: 'buzios',
        name: 'Búzios',
        description: 'O charme praiano e sofisticado da península mais famosa do Brasil.',
        image: '/images/collections/buzios.jpg',
        city: 'Búzios',
        productCount: 0,
    },
    {
        id: 5,
        slug: 'sao-paulo',
        name: 'São Paulo',
        description: 'A energia e diversidade da maior metrópole da América Latina.',
        image: '/images/collections/sao-paulo.jpg',
        city: 'São Paulo',
        productCount: 0,
    },
];

// Tipos de produtos
const productTypes = [
    {
        id: 1,
        slug: 'bolsas',
        name: 'Bolsas',
        icon: '👜',
        description: 'Bolsas exclusivas com estampas de pontos turísticos',
    },
    {
        id: 2,
        slug: 'copos',
        name: 'Copos',
        icon: '🥤',
        description: 'Copos térmicos e canecas personalizadas',
    },
    {
        id: 3,
        slug: 'posters',
        name: 'Posters',
        icon: '🖼️',
        description: 'Arte em pôsteres de alta qualidade',
    },
    {
        id: 4,
        slug: 'jogos-americanos',
        name: 'Jogos Americanos',
        icon: '🍽️',
        description: 'Jogos americanos para decorar sua mesa',
    },
    {
        id: 5,
        slug: 'bones',
        name: 'Bonés',
        icon: '🧢',
        description: 'Bonés criativos para montar',
    },
    {
        id: 6,
        slug: 'mouse-pads',
        name: 'Mouse Pads',
        icon: '🖱️',
        description: 'Mouse pads com designs exclusivos',
    },
];

module.exports = { collections, productTypes };
