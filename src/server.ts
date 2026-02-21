import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT || 3333;

// Middlewares de Segurança e Parse
app.use(helmet()); // Protege headers HTTP
app.use(cors({ origin: '*' })); // Na vida real, colocar a URL do seu Netlify aqui!
app.use(express.json()); // Permite receber JSON no body

// ==========================================
// ROTA 1: VERIFICADOR DE LINKS (SCANNER)
// ==========================================
app.post('/api/scan', (req: Request, res: Response) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'A URL é obrigatória para a análise.' });
  }

  // Simulando um delay de processamento de IA (Threat Intelligence)
  setTimeout(() => {
    const isSuspicious = url.includes('gratis') || url.includes('promocao') || url.includes('bit.ly');
    
    res.json({
      isSafe: !isSuspicious,
      message: isSuspicious ? 'Ameaça Detectada!' : 'Parece Seguro',
      details: isSuspicious 
        ? 'Este link apresenta padrões comuns de phishing ou golpes. Recomendamos não acessar.' 
        : 'Não encontramos registros maliciosos para este link nas nossas bases de dados.',
    });
  }, 1500);
});

// ==========================================
// ROTA 2: MONITORAMENTO DA DARK WEB
// ==========================================
app.post('/api/monitor', (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'E-mail inválido fornecido.' });
  }

  // Banco de dados mockado de vazamentos
  const mockLeaks = [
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

  setTimeout(() => {
    // Regra: Se tiver a palavra "seguro", retorna vazio. Se não, retorna os vazamentos.
    if (email.toLowerCase().includes('seguro')) {
      res.json({ leaks: [] });
    } else {
      res.json({ leaks: mockLeaks });
    }
  }, 2000);
});

// ==========================================
// START DO SERVIDOR
// ==========================================
app.listen(PORT, () => {
  console.log(`🛡️ Escudo Cidadão API rodando blindada na porta ${PORT}`);
});