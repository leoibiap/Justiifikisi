# JUSTIFIKISI - Advocacia Inteligente

Um sistema completo de advocacia impulsionado por inteligência artificial para geração de petições, roteiros de audiência, relatórios de postura, pesquisas em jurisprudência e suporte ao dia a dia do advogado e bacharel.

## Deploy no Render.com

1. Faça Fork ou clone do repositório no GitHub.
2. Crie uma conta gratuita em [render.com](https://render.com).
3. Clique em **New** > **Web Service** e conecte seu GitHub.
4. O Render detectará as configurações do `render.yaml` automaticamente.
5. Em **Environment**, adicione a variável de ambiente `API_KEY` usando a chave obtida em [Google AI Studio](https://aistudio.google.com/apikey) (tier gratuito).
6. O deploy iniciará automaticamente!

## Desenvolvimento Local

```bash
npm install
cp .env.example .env
# Configure sua API_KEY no arquivo .env
npm run dev
```

## Variáveis de Ambiente

- `API_KEY`: **Obrigatória** para conexão com a API do Google Gemini.
- `NODE_ENV`: Opcional (usada para distinguir dev e production, o Render já insere como production).
- `PORT`: Opcional (por padrão a aplicação usa 3000).
- `PAYPAL_CLIENT_ID`: Opcional para integração de pagamentos e recursos premium.

## Manter ativo no Free Tier do Render

Aplicativos no Free Tier do Render.com podem suspender atividades após 15 minutos sem tráfego. Para contornar e manter sua aplicação de advocacia sempre preparada rapidamente:
- Utilize recursos como o [cron-job.org](https://cron-job.org/en/).
- Configure um job a cada 10 minutos apontando a requisição GET para a verificação de saúde da sua API recém-montada (`https://SEU_DOMINIO.onrender.com/healthz`). Isso evita o modo sleep.

## Firebase (Opcional)

A aplicação foi projetada de forma resiliente operando em **Standalone Mode**. Se você não preencher ou não utilizar o `firebase-applet-config.json`, todos os dados (histórico de petições, preferências, usuário) serão armazenados de forma segura localmente no seu dispositivo via `localStorage`.

*   **Para usar com o Firebase (Múltiplos Dispositivos / Nuvem):** Preencha as credenciais no painel do AI Studio para criar o arquivo automaticamente ou importe suas próprias credenciais em `firebase-applet-config.json`.
*   **Para usar sem o Firebase:** Simplesmente não configure nada! A ferramenta iniciará em "StandAlone Mode".

## Tecnologias Utilizadas

- React
- Vite
- Express
- TypeScript
- `@google/genai`
- TailwindCSS

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
