import express from "express";
import { createServer as createViteServer } from "vite";
import process from "process";
import path from "path";
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

// Security and Performance Middlewares
app.use(helmet({
  contentSecurityPolicy: false, // Vite dev server compatibility
  crossOriginEmbedderPolicy: false
}));
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '10mb' }));

// Rate Limiting Config
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 requests per IP
  message: { error: 'Excedido o limite de requisições. Tente novamente mais tarde.' }
});

app.use('/api', apiLimiter);

// Health check
app.get("/healthz", (req, res) => {
  res.status(200).send("OK");
});

// PayPal Config
app.get("/api/paypal-config", (req, res) => {
  res.json({ clientId: process.env.PAYPAL_CLIENT_ID || process.env.VITE_PAYPAL_CLIENT_ID });
});

// PROXY DATAJUD — evita CORS no browser
app.post('/api/datajud/:tribunal', async (req, res) => {
  const tribunal = req.params.tribunal?.toLowerCase();
  // Hardcoded for reliability as requested. Public API Key from CNJ DataJud Wiki.
  const DATAJUD_API_KEY = 'cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw==';
  const url = `https://api-publica.datajud.cnj.jus.br/api_publica_${tribunal}/_search`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `APIKey ${DATAJUD_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err: any) {
    res.status(500).json({ error: 'Erro ao consultar DataJud', details: err.message });
  }
});

// PAYPAL_SECRET is available for server-to-server validation if needed
const PAYPAL_SECRET = process.env.PAYPAL_SECRET;

app.post("/api/paypal/create-order", async (req, res) => {
  const { planId } = req.body;
  const plans: Record<string, { name: string, amount: string }> = {
    'standard': { name: 'Plano Standard', amount: '180.00' },
    'premium': { name: 'Plano Premium', amount: '280.00' },
  };

  const plan = plans[planId];
  if (!plan) return res.status(400).json({ error: 'Plano inválido' });

  res.json({ 
    purchase_units: [{
      amount: { currency_code: 'BRL', value: plan.amount },
      description: plan.name
    }]
  });
});

// Serpro API Proxy
let serproToken: { token: string, expiresAt: number } | null = null;
const SERPRO_CONSUMER_KEY = process.env.SERPRO_CONSUMER_KEY;
const SERPRO_CONSUMER_SECRET = process.env.SERPRO_CONSUMER_SECRET;

async function getSerproToken() {
  if (!SERPRO_CONSUMER_KEY || !SERPRO_CONSUMER_SECRET) {
    throw new Error('Credenciais do Serpro (KEY/SECRET) não configuradas.');
  }
  if (serproToken && Date.now() < serproToken.expiresAt) {
    return serproToken.token;
  }
  const credentials = Buffer.from(`${SERPRO_CONSUMER_KEY}:${SERPRO_CONSUMER_SECRET}`).toString('base64');
  const response = await fetch('https://gateway.apiserpro.serpro.gov.br/token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    throw new Error('Falha ao obter token do Serpro');
  }

  const data = await response.json();
  serproToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000 // refresh 1 min before expiry
  };
  return serproToken.token;
}

app.post("/api/serpro", async (req, res) => {
  const { cnpj, type } = req.body;
  if (!cnpj || !type) return res.status(400).json({ error: 'CNPJ e tipo de consulta são obrigatórios.' });

  try {
    const token = await getSerproToken();
    const endpoint = `https://gateway.api.serpro.gov.br/consulta-cnpj/v2/${type}/${cnpj}`;
    
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
    
    res.status(response.status).json(data);
  } catch (error: any) {
    console.error('[Server] Serpro Proxy Error:', error);
    res.status(500).json({ error: error.message || 'Erro ao consultar Serpro no servidor' });
  }
});

// serproToken, getSerproToken, etc. (keep serpro)

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamic import to avoid vite dependency in production
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

}

startServer();
