import React, { useState } from 'react';
import { loginEmail, registerEmail, sendReset, loginWithGoogle } from '../lib/actions';
import Logo from './Logo';
import { motion } from 'motion/react';

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (isRegister) {
      await registerEmail(email, password);
    } else {
      await loginEmail(email, password);
    }
    setLoading(false);
  };

  const handleReset = async () => {
    if (!email) {
      alert('Por favor, insira seu e-mail para redefinir a senha.');
      return;
    }
    await sendReset(email);
  };

  return (
    <div className="login-page">
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="login-header">
          <Logo size={48} />
          <h1>Justifikisi</h1>
          <p>{isRegister ? 'Crie sua conta' : 'Acesse a plataforma'}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>E-mail</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="seu@email.com"
            />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Processando...' : (isRegister ? 'Criar Minha Conta' : 'Entrar com E-mail')}
          </button>
        </form>

        <div className="login-divider">
          <span>OU ACESSE COM</span>
        </div>

        <button onClick={loginWithGoogle} className="google-login-button" disabled={loading}>
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" referrerPolicy="no-referrer" />
          Continuar com Google
        </button>

        <div className="login-footer">
          {!isRegister && (
            <button onClick={handleReset} className="reset-link">
              Esqueceu a senha?
            </button>
          )}
          <span className="restriction-notice">Acesso restrito a usuários autorizados</span>
        </div>
      </motion.div>

      <style>{`
        .restriction-notice {
          font-size: 10px;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 8px;
        }
        .login-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: #f8fafc;
          padding: 20px;
        }
        .login-card {
          background: white;
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
        }
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .login-header h1 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-top: 16px;
        }
        .login-header p {
          color: #64748b;
          font-size: 14px;
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          margin-bottom: 6px;
        }
        .form-group input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
        }
        .login-button {
          width: 100%;
          padding: 12px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .login-button:hover {
          background: #1d4ed8;
        }
        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .login-divider {
          display: flex;
          align-items: center;
          margin: 24px 0;
          color: #94a3b8;
          font-size: 12px;
        }
        .login-divider::before, .login-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #e2e8f0;
        }
        .login-divider span {
          margin: 0 12px;
        }
        .google-login-button {
          width: 100%;
          padding: 10px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
          transition: background 0.2s;
        }
        .google-login-button:hover {
          background: #f1f5f9;
        }
        .google-login-button img {
          width: 18px;
          height: 18px;
        }
        .login-footer {
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: center;
        }
        .login-footer button {
          background: none;
          border: none;
          color: #2563eb;
          font-size: 13px;
          cursor: pointer;
          font-weight: 500;
        }
        .login-footer button:hover {
          text-decoration: underline;
        }
        .reset-link {
          color: #64748b !important;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
