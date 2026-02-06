// Produtos Souvenir Editions - Sincronizados com CSV
const products = [
    {
        "id": 1,
        "name": "CRIATIVO Boné para Montar  - Nascer do Dia no Cristo",
        "slug": "bone-nascer-dia-cristo",
        "sku": "BONCRIS001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 16.3,
        "description": "Boné criativo para montar com estampa do nascer do dia no Cristo Redentor.",
        "details": [
            "Tamanho único",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-1.jpg"
        ],
        "stock": 50,
        "featured": true
    },
    {
        "id": 2,
        "name": "CRIATIVO Boné para Montar - Noite no Cristo",
        "slug": "bone-noite-cristo",
        "sku": "BONCRIS002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 0,
        "description": "Boné criativo para montar com estampa noturna do Cristo Redentor.",
        "details": [
            "Tamanho único",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-2.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 3,
        "name": "Criativo Boné para Montar - Cristo nas Nuvens",
        "slug": "bone-cristo-nuvens",
        "sku": "BONCRIS003",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 0,
        "description": "Boné criativo para montar com estampa do Cristo entre nuvens.",
        "details": [
            "Tamanho único",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-3.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 4,
        "name": "CRIATIVO Boné para Montar - Todo Branco",
        "slug": "bone-branco-cristo",
        "sku": "BONCRIS004",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 0,
        "description": "Boné criativo para montar em design todo branco.",
        "details": [
            "Tamanho único",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-4.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 5,
        "name": "CRIATIVo Boné para Montar - Cristo em Fotos",
        "slug": "bone-cristo-fotos",
        "sku": "BONCRIS005",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 0,
        "description": "Boné criativo para montar com colagem de fotos do Cristo.",
        "details": [
            "Tamanho único",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-5.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 6,
        "name": "CRIATIVO Boné para Montar - Infantil",
        "slug": "bone-infantil-cristo",
        "sku": "BONCRIS006",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bones",
        "productTypeName": "Bonés",
        "priceRetail": 30,
        "priceWholesale": 22,
        "costPrice": 0,
        "description": "Boné criativo infantil para montar.",
        "details": [
            "Tamanho infantil",
            "Para montar",
            "Dimensões: 19 x 28 cm",
            "Peso: 50g"
        ],
        "images": [
            "/images/products/bone-cristo-6.jpg"
        ],
        "stock": 50,
        "featured": true
    },
    {
        "id": 7,
        "name": "Lindo Jogo Americano - Borboletas",
        "slug": "jogo-americano-borboletas",
        "sku": "JOGCRIS001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "jogos-americanos",
        "productTypeName": "Jogos Americanos",
        "priceRetail": 35,
        "priceWholesale": 26.5,
        "costPrice": 19.51,
        "description": "Jogo americano com design de borboletas e Cristo Redentor.",
        "details": [
            "Unidade individual",
            "Material premium",
            "Fácil limpeza"
        ],
        "images": [
            "/images/products/jogo-borboletas.jpg"
        ],
        "stock": 40,
        "featured": true
    },
    {
        "id": 8,
        "name": "Lindo Jogo Americano - Asa Delta",
        "slug": "jogo-americano-asa-delta",
        "sku": "JOGCRIS002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "jogos-americanos",
        "productTypeName": "Jogos Americanos",
        "priceRetail": 35,
        "priceWholesale": 26.5,
        "costPrice": 19.51,
        "description": "Jogo americano com design de asa delta.",
        "details": [
            "Unidade individual",
            "Material premium",
            "Fácil limpeza"
        ],
        "images": [
            "/images/products/jogo-asa-delta.jpg"
        ],
        "stock": 40,
        "featured": false
    },
    {
        "id": 9,
        "name": "Criativo Copo Eco - Modelo Marchetaria",
        "slug": "copo-eco-marchetaria",
        "sku": "COPCRIS001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "copos",
        "productTypeName": "Copos",
        "priceRetail": 29,
        "priceWholesale": 21.5,
        "costPrice": 15.96,
        "description": "Copo ecológico com design de marchetaria.",
        "details": [
            "Material ecológico",
            "Reutilizável",
            "Lavável"
        ],
        "images": [
            "/images/products/copo-marchetaria.jpg"
        ],
        "stock": 60,
        "featured": true
    },
    {
        "id": 10,
        "name": "Lindo Jogo Americano Cristo Redentor - Madeira Clara",
        "slug": "jogo-americano-madeira-clara",
        "sku": "JOGCRIS003",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "jogos-americanos",
        "productTypeName": "Jogos Americanos",
        "priceRetail": 35,
        "priceWholesale": 26.5,
        "costPrice": 19.51,
        "description": "Jogo americano com visual de madeira clara.",
        "details": [
            "Unidade individual",
            "Visual madeira clara",
            "Fácil limpeza"
        ],
        "images": [
            "/images/products/jogo-madeira-clara.jpg"
        ],
        "stock": 40,
        "featured": false
    },
    {
        "id": 11,
        "name": "Lindo Jogo Americano - Madeira Escura",
        "slug": "jogo-americano-madeira-escura",
        "sku": "JOGCRIS004",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "jogos-americanos",
        "productTypeName": "Jogos Americanos",
        "priceRetail": 35,
        "priceWholesale": 26.5,
        "costPrice": 19.51,
        "description": "Jogo americano com visual de madeira escura.",
        "details": [
            "Unidade individual",
            "Visual madeira escura",
            "Fácil limpeza"
        ],
        "images": [
            "/images/products/jogo-madeira-escura.jpg"
        ],
        "stock": 40,
        "featured": false
    },
    {
        "id": 12,
        "name": "Lindo Jogo Americano  - Para as Crianças",
        "slug": "jogo-americano-infantil",
        "sku": "JOGCRIS005",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "jogos-americanos",
        "productTypeName": "Jogos Americanos",
        "priceRetail": 35,
        "priceWholesale": 26.5,
        "costPrice": 19.51,
        "description": "Jogo americano com design infantil colorido.",
        "details": [
            "Unidade individual",
            "Design infantil",
            "Cores vibrantes"
        ],
        "images": [
            "/images/products/jogo-infantil.jpg"
        ],
        "stock": 40,
        "featured": false
    },
    {
        "id": 14,
        "name": "CRIATIVO Copo Eco - Modelo Infantil",
        "slug": "copo-eco-infantil",
        "sku": "COPCRIS004",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "copos",
        "productTypeName": "Copos",
        "priceRetail": 29,
        "priceWholesale": 21.5,
        "costPrice": 15.96,
        "description": "Copo ecológico com design infantil.",
        "details": [
            "Material ecológico",
            "Reutilizável",
            "Design infantil"
        ],
        "images": [
            "/images/products/copo-infantil.jpg"
        ],
        "stock": 60,
        "featured": false
    },
    {
        "id": 15,
        "name": "CRIATIVO Copo Eco - Asa Delta",
        "slug": "copo-eco-asa-delta",
        "sku": "COPCRIS003",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "copos",
        "productTypeName": "Copos",
        "priceRetail": 29,
        "priceWholesale": 21.5,
        "costPrice": 15.96,
        "description": "Copo ecológico com design de asa delta.",
        "details": [
            "Material ecológico",
            "Reutilizável",
            "Lavável"
        ],
        "images": [
            "/images/products/copo-asa-delta.jpg"
        ],
        "stock": 60,
        "featured": false
    },
    {
        "id": 16,
        "name": "Criativo Copo Eco - Borboletas",
        "slug": "copo-eco-borboletas",
        "sku": "COPCRIS002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "copos",
        "productTypeName": "Copos",
        "priceRetail": 29,
        "priceWholesale": 21.5,
        "costPrice": 15.96,
        "description": "Copo ecológico com design de borboletas.",
        "details": [
            "Material ecológico",
            "Reutilizável",
            "Lavável"
        ],
        "images": [
            "/images/products/copo-borboletas.jpg"
        ],
        "stock": 60,
        "featured": false
    },
    {
        "id": 19,
        "name": "Bolsa Design Exclusivo - Marchetaria",
        "slug": "bolsa-laranja-cristo",
        "sku": "BOLCRIS002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 75,
        "priceWholesale": 56,
        "costPrice": 41.49,
        "description": "Bolsa com design exclusivo em laranja vibrante.",
        "details": [
            "Design exclusivo",
            "Dimensões: 7 x 7 x 52 cm",
            "Peso: 40g"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": true
    },
    {
        "id": 20,
        "name": "Bolsa Design Exclusivo - Verde",
        "slug": "poster-redentor-espelhado",
        "sku": "BOLCRIS001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 75,
        "priceWholesale": 42,
        "costPrice": 41.49,
        "description": "Poster com borda espelhada para montar.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Dimensões: 37 x 25 cm"
        ],
        "images": [
            "/images/products/poster-redentor.jpg"
        ],
        "stock": 50,
        "featured": true
    },
    {
        "id": 21,
        "name": "Bolsa com Design Exclusivo - Laranja",
        "slug": "poster-azul-espelhado",
        "sku": "BOLCRIS005",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 75,
        "priceWholesale": 42,
        "costPrice": 41.49,
        "description": "Poster em tom azul com borda espelhada.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Dimensões: 37 x 25 cm"
        ],
        "images": [
            "/images/products/poster-azul.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 22,
        "name": "Poster com borda espelhada - Redentor - para montar",
        "slug": "poster-nuvem-rosa",
        "sku": "POSCRIS008",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 79,
        "priceWholesale": 87,
        "costPrice": 31.35,
        "description": "Poster premium com nuvem rosa.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Edição Premium"
        ],
        "images": [
            "/images/products/poster-nuvem-rosa.jpg"
        ],
        "stock": 30,
        "featured": true
    },
    {
        "id": 23,
        "name": "POSTER COM BORDA ESPELHADA - AZUL - PARA MONTAR",
        "slug": "poster-vinho",
        "sku": "POSCRIS007",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 79,
        "priceWholesale": 42,
        "costPrice": 31.35,
        "description": "Poster em tom vinho elegante.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Dimensões: 37 x 25 cm"
        ],
        "images": [
            "/images/products/poster-vinho.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 24,
        "name": "Poster com Borda Espelhada - Nuvem Rosa - Para montar",
        "slug": "poster-vista-cristo",
        "sku": "POSCRIS006",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 116,
        "priceWholesale": 42,
        "costPrice": 64.21,
        "description": "Vista panorâmica do Cristo Redentor.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Dimensões: 37 x 25 cm"
        ],
        "images": [
            "/images/products/poster-vista.jpg"
        ],
        "stock": 50,
        "featured": false
    },
    {
        "id": 25,
        "name": "Poster com Borda Espelhada - Vinho - Para Montar*",
        "slug": "poster-jardim-botanico",
        "sku": "POSCRIS005",
        "collection": "rio-de-janeiro",
        "collectionName": "Rio de Janeiro",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 79,
        "priceWholesale": 87,
        "costPrice": 31.35,
        "description": "Vista do Jardim Botânico.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Edição Premium"
        ],
        "images": [
            "/images/products/poster-jardim.jpg"
        ],
        "stock": 30,
        "featured": true
    },
    {
        "id": 26,
        "name": "Poster COM BORDA ESPELHADA - Vista do Cristo - para Montar",
        "slug": "bolsa-tiete-sp",
        "sku": "POSCRIS004",
        "collection": "sao-paulo",
        "collectionName": "São Paulo",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 79,
        "priceWholesale": 51,
        "costPrice": 31.35,
        "description": "Bolsa com design exclusivo inspirado no Tietê.",
        "details": [
            "Design exclusivo",
            "Dimensões: 45 x 50 cm",
            "Peso: 50g"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": true
    },
    {
        "id": 27,
        "name": "Poster com Borda Espelhada - Jardim Botânico - Para Montar*",
        "slug": "bolsa-telada-i-love-rio",
        "sku": "POSCRIS003",
        "collection": "rio-de-janeiro",
        "collectionName": "Rio de Janeiro",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 116,
        "priceWholesale": 54,
        "costPrice": 64.21,
        "description": "Bolsa telada especial I LOVE RIO.",
        "details": [
            "Design exclusivo",
            "Material telado",
            "Dimensões: 45 x 50 cm"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": true
    },
    {
        "id": 28,
        "name": "Bolsa Design Exclusivo - Tietê - São Paulo",
        "slug": "bolsa-pescadores-canoas-buzios",
        "sku": "BOLTIET001",
        "collection": "buzios",
        "collectionName": "Búzios",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 68,
        "priceWholesale": 47,
        "costPrice": 37.68,
        "description": "Bolsa com pescadores e canoas de Búzios.",
        "details": [
            "Design exclusivo",
            "Dimensões: 7 x 52 cm",
            "Peso: 40g"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 25,
        "featured": true
    },
    {
        "id": 30,
        "name": "Especial - Bolsa Telada - Design Exclusivo - I LOVE RIO",
        "slug": "bolsa-borboleta",
        "sku": "BOLRIO002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 72,
        "priceWholesale": 56,
        "costPrice": 40.21,
        "description": "Bolsa com design de borboletas.",
        "details": [
            "Design exclusivo",
            "Dimensões: 7 x 7 x 52 cm",
            "Peso: 40g"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 31,
        "name": "Bolsa  - Design Exclusivo - Pescadores e Canoas - Búzios",
        "slug": "bolsa-asa-delta",
        "sku": "BOLBUZI002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 66,
        "priceWholesale": 56,
        "costPrice": 34.54,
        "description": "Bolsa com design de asa delta.",
        "details": [
            "Design exclusivo",
            "Dimensões: 7 x 7 x 52 cm",
            "Peso: 40g"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 32,
        "name": "Bolsa  - Design Exclusivo - Pescadores - Búzios",
        "slug": "poster-botafogo",
        "sku": "BOLBUZI001",
        "collection": "rio-de-janeiro",
        "collectionName": "Rio de Janeiro",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 66,
        "priceWholesale": 87,
        "costPrice": 36.54,
        "description": "Vista da Enseada de Botafogo.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Edição Premium"
        ],
        "images": [
            "/images/products/poster-botafogo.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 33,
        "name": "Bolsa Design Exclusivo - Borboleta",
        "slug": "bolsa-design-exclusivo---borboleta",
        "sku": "BOLCRIS004",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 75,
        "priceWholesale": 56,
        "costPrice": 41.49,
        "description": "Produto exclusivo: Bolsa Design Exclusivo - Borboleta",
        "details": [
            "Design exclusivo"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 34,
        "name": "Bolsa Design Exclusivo - Asa Delta",
        "slug": "bolsa-telada-i-love-rio-2",
        "sku": "BOLCRIS003",
        "collection": "rio-de-janeiro",
        "collectionName": "Rio de Janeiro",
        "productType": "bolsas",
        "productTypeName": "Bolsas",
        "priceRetail": 75,
        "priceWholesale": 54,
        "costPrice": 41.49,
        "description": "Bolsa telada I LOVE RIO - segunda variante.",
        "details": [
            "Design exclusivo",
            "Material telado",
            "Dimensões: 45 x 50 cm"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 35,
        "name": "Poster com Borda Espelhada - Botafogo - Para Montar*",
        "slug": "poster-com-borda-espelhada---botafogo---para-montar*",
        "sku": "POSCRIS002",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 116,
        "priceWholesale": 87,
        "costPrice": 64.21,
        "description": "Produto exclusivo: Poster com Borda Espelhada - Botafogo - Para Montar*",
        "details": [
            "Design exclusivo"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 36,
        "name": "Poster com Borda Espelhada - Cabeça Cristo - Para Montar*",
        "slug": "poster-com-borda-espelhada---cabeca-cristo---para-montar*",
        "sku": "POSCRIS001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 79,
        "priceWholesale": 42,
        "costPrice": 31.35,
        "description": "Produto exclusivo: Poster com Borda Espelhada - Cabeça Cristo - Para Montar*",
        "details": [
            "Design exclusivo"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 37,
        "name": "Especial - Bolsa Telada - Design Exclusivo - I LOVE RIO",
        "slug": "especial---bolsa-telada---design-exclusivo---i-love-rio",
        "sku": "BOLRIO001",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 72,
        "priceWholesale": 54,
        "costPrice": 40.21,
        "description": "Produto exclusivo: Especial - Bolsa Telada - Design Exclusivo - I LOVE RIO",
        "details": [
            "Design exclusivo"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 30,
        "featured": false
    },
    {
        "id": 40,
        "name": "Poster COM BORDA ESPELHADA - Vista do Cristo 2 - para Montar",
        "slug": "poster-vista-cristo-2",
        "sku": "1CEBF9A4",
        "collection": "cristo-redentor",
        "collectionName": "Cristo Redentor",
        "productType": "posters",
        "productTypeName": "Posters",
        "priceRetail": 70,
        "priceWholesale": 40,
        "costPrice": 30,
        "description": "Segunda versão da vista do Cristo.",
        "details": [
            "Para montar",
            "Borda espelhada",
            "Design exclusivo"
        ],
        "images": [
            "/produto-teste.jpg"
        ],
        "stock": 50,
        "featured": false
    }
];

module.exports = products;
