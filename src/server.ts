import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT || 3333;

// Middlewares de Segurança
app.use(helmet()); 
app.use(cors()); // Permite que o Frontend acesse a API
app.use(express.json());

// --- DATABASE MOCK (Simulando um Banco de Dados) ---
const DATABASE_LEAKS = [
  {
    id: 1,
    source: 'LinkedIn (Vazamento Histórico)',
    date: 'Maio de 2016',
    compromisedData: ['E-mails', 'Senhas'],
    description: 'Em 2016, milhões de credenciais do LinkedIn foram colocadas à venda na Dark Web.'
  },
  {
    id: 2,
    source: 'Canva',
    date: 'Maio de 2019',
    compromisedData: ['E-mails', 'Nomes', 'Localização'],
    description: 'O Canva sofreu uma violação de dados que expôs informações de milhões de usuários.'
  }
];

// --- ROTAS ---

// Rota de Health Check (Pra saber se o servidor tá vivo)
app.get('/', (req, res) => res.send('🛡️ API Escudo Cidadão está online!'));

// 1. Scanner de Links
app.post('/api/scan', (req: Request, res: Response) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: 'URL é obrigatória.' });

  // Lógica de análise simplificada
  const isSuspicious = url.toLowerCase().includes('gratis') || 
                       url.toLowerCase().includes('promocao') || 
                       url.toLowerCase().includes('bit.ly');

  setTimeout(() => {
    res.json({
      isSafe: !isSuspicious,
      message: isSuspicious ? 'Ameaça Detectada!' : 'Parece Seguro',
      details: isSuspicious 
        ? 'Este link apresenta padrões comuns de phishing. Recomendamos não acessar.' 
        : 'Nenhum registro malicioso encontrado para este link.'
    });
  }, 1200);
});

// 2. Monitoramento de E-mail
app.post('/api/monitor', (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ error: 'E-mail é obrigatório.' });

  setTimeout(() => {
    // Se o e-mail tiver "seguro", fingimos que não há vazamentos
    if (email.toLowerCase().includes('seguro')) {
      return res.json({ leaks: [] });
    }
    res.json({ leaks: DATABASE_LEAKS });
  }, 1800);
});

app.listen(PORT, () => {
  console.log(`🚀 Server rodando em http://localhost:${PORT}`);
});