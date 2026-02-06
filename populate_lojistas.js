// Script para popular lojistas de exemplo no sistema
// Execute este código no console do navegador enquanto estiver na aplicação

const lojistasExemplo = [
    {
        name: 'Maria Silva Santos',
        username: 'maria.silva',
        password: '123456',
        email: 'maria.silva@lojasouvenir.com.br',
        phone: '(21) 98765-4321',
        cpfCnpj: '12.345.678/0001-90',
        birthdate: '1985-03-15',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'João Pedro Oliveira',
        username: 'joao.oliveira',
        password: '123456',
        email: 'joao@memoriasdorio.com',
        phone: '(21) 97654-3210',
        cpfCnpj: '23.456.789/0001-01',
        birthdate: '1990-07-22',
        city: 'Niterói',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Ana Carolina Ferreira',
        username: 'ana.ferreira',
        password: '123456',
        email: 'ana@souvenirscariocas.com.br',
        phone: '(21) 96543-2109',
        cpfCnpj: '34.567.890/0001-12',
        birthdate: '1988-11-08',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Carlos Eduardo Lima',
        username: 'carlos.lima',
        password: '123456',
        email: 'contato@lembrancinhasrj.com',
        phone: '(21) 95432-1098',
        cpfCnpj: '45.678.901/0001-23',
        birthdate: '1982-05-30',
        city: 'São Gonçalo',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Juliana Costa Almeida',
        username: 'juliana.costa',
        password: '123456',
        email: 'juliana@cristogifts.com.br',
        phone: '(21) 94321-0987',
        cpfCnpj: '56.789.012/0001-34',
        birthdate: '1992-09-17',
        city: 'Duque de Caxias',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Roberto Mendes Silva',
        username: 'roberto.mendes',
        password: '123456',
        email: 'roberto@turismorio.com',
        phone: '(21) 93210-9876',
        cpfCnpj: '67.890.123/0001-45',
        birthdate: '1978-12-03',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Fernanda Rodrigues Costa',
        username: 'fernanda.rodrigues',
        password: '123456',
        email: 'fernanda@artesanatoturismo.com.br',
        phone: '(21) 92109-8765',
        cpfCnpj: '78.901.234/0001-56',
        birthdate: '1995-02-28',
        city: 'Nova Iguaçu',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Paulo Henrique Santos',
        username: 'paulo.santos',
        password: '123456',
        email: 'paulo@lojacorcovado.com',
        phone: '(21) 91098-7654',
        cpfCnpj: '89.012.345/0001-67',
        birthdate: '1987-06-14',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Camila Souza Martins',
        username: 'camila.souza',
        password: '123456',
        email: 'camila@presente.rj.com.br',
        phone: '(21) 90987-6543',
        cpfCnpj: '90.123.456/0001-78',
        birthdate: '1991-10-25',
        city: 'Belford Roxo',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Ricardo Alves Pereira',
        username: 'ricardo.alves',
        password: '123456',
        email: 'ricardo@maravilhacarioca.com.br',
        phone: '(21) 89876-5432',
        cpfCnpj: '01.234.567/0001-89',
        birthdate: '1984-04-19',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Patrícia Lima Barbosa',
        username: 'patricia.lima',
        password: '123456',
        email: 'patricia@zonasulturismo.com',
        phone: '(21) 88765-4321',
        cpfCnpj: '11.234.567/0001-90',
        birthdate: '1993-08-07',
        city: 'Rio de Janeiro',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    },
    {
        name: 'Marcos Vinícius Rocha',
        username: 'marcos.rocha',
        password: '123456',
        email: 'marcos@ricordicariocas.com.br',
        phone: '(21) 87654-3210',
        cpfCnpj: '22.345.678/0001-01',
        birthdate: '1989-01-12',
        city: 'Mesquita',
        state: 'RJ',
        role: 'wholesale',
        accountType: 'lojista'
    }
];

// Adicionar ao localStorage
const existingUsers = JSON.parse(localStorage.getItem('souvenir_users_db') || '[]');
const mergedUsers = [...existingUsers, ...lojistasExemplo];
localStorage.setItem('souvenir_users_db', JSON.stringify(mergedUsers));

console.log(`✅ ${lojistasExemplo.length} lojistas de exemplo foram adicionados!`);
console.log('Recarregue a página e faça login no Admin para visualizar.');
