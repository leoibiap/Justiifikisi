# Checklist de Deploy: JUSTIFIKISI no Render.com

Este documento é seu guia definitivo para colocar o **Justifikisi** no ar através do [Render.com](https://render.com/). A aplicação foi preparada para ser reconhecida automaticamente. Basta seguir os passos:

## 📋 Pré-requisitos
- [ ] Conta ativa no [GitHub](https://github.com/).
- [ ] Conta gratuita criada no [Render.com](https://render.com/).
- [ ] Sua chave secreta do Google Gemini (obtida gratuitamente em [Google AI Studio](https://aistudio.google.com/apikey)).

---

## 🚀 Passo 1: Subir o Código no GitHub
1. Crie um novo repositório (público ou privado) na sua conta do GitHub.
2. Faça o push de todos os arquivos deste projeto para a branch principal (`main`).
   > *Dica: Certifique-se de que a pasta `node_modules` e o arquivo `.env` não sejam enviados, o arquivo `.gitignore` já está configurado para evitá-los.*

## ⚙️ Passo 2: Configurar Serviço no Render.com
1. No painel (Dashboard) do Render, clique no botão **New** (Novo) e selecione **Web Service**.
2. Escolha a opção **Build and deploy from a Git repository**.
3. Conecte sua conta do GitHub (caso não esteja conectada) e selecione o repositório onde você acabou de subir o Justifikisi.
4. Clique em **Connect**.

## 🪄 Passo 3: Deploy Automático (render.yaml)
1. O Render detectará automaticamente o arquivo raiz `render.yaml`.
2. O sistema preencherá todas as opções de configuração automaticamente (Comandos de Build: `npm install && npm run build` e Comando de Start: `npm start`).
3. Confirme e avance.

## 🔐 Passo 4: Variáveis de Ambiente (Environment)
1. Na tela de configurações do serviço no Render, role até a seção de **Environment Variables** (Variáveis de Ambiente).
2. Adicione **obrigatoriamente** a chave de integração da IA:
   - **Key:** `API_KEY`
   - **Value:** *(Cole aqui a sua chave do Google AI Studio)*
3. As variáveis `NODE_ENV` (já vai como `production`) e a porta (`PORT`) serão injetadas automaticamente pelo próprio ambiente do Render.
4. *(Opcional)* Se desejar pagamentos com PayPal, insira também `PAYPAL_CLIENT_ID`. Se tiver o próprio backend de processamento de tribunais, adicione `DATAJUD_API_KEY`.

## 🎉 Passo 5: Publicar
1. Clique em **Deploy Web Service** (ou Save/Apply, caso o deploy já tenha começado e você inseriu as variáveis durante ele).
2. Aguarde entre 2 a 5 minutos. O Render vai instalar os pacotes, rodar o vite build e inicializar o servidor em Express (`server.ts`).
3. Acompanhe os _Logs_ na tela. Assim que a mensagem informando que a porta está sendo ouvida aparecer, a aplicação estará no ar!
4. **Verifique acessando a URL gerada pelo Render** (ex: `https://justifikisi-xyz.onrender.com`).

---

### Observação sobre a Hospedagem Gratuita (Free Tier)
Se você estiver utilizando o plano gratuito do Render, a aplicação pode "hibernar" (`Sleep`) após 15 minutos sem receber acessos, demorando cerca de 1 minuto para carregar o primeiro acesso quando for acordada. 
Para resolver isso, você pode cadastrar a url do seu novo serviço (ex: `https://justifikisi-xyz.onrender.com/healthz`) num serviço de ping gratuito (como o [cron-job.org](https://cron-job.org/en/)) para acessá-la a cada 10 minutos.
