import React, { useState } from 'react';
import Logo from './Logo';

export default function AccessCodeScreen({ onAccessGranted }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isHovered, setIsHovered] = useState(true);
  const [isFocused, setIsFocused] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim() === 'JUSTI') {
      localStorage.setItem('justifikisi_access_granted', 'true');
      onAccessGranted();
    } else {
      setError('Código inválido. Solicite acesso ao administrador.');
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'radial-gradient(circle at center, #2D1500 0%, #1C1008 100%)',
      color: '#FFFFFF',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 122, 53, 0.05)',
        padding: '3rem',
        borderRadius: '1.5rem',
        border: '1px solid rgba(255, 122, 53, 0.5)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Logo />
          <span style={{ fontWeight: 900, letterSpacing: '-0.05em', fontSize: '1.5rem', color: '#FFFFFF' }}>JUSTIFIKISI</span>
        </div>

        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L12 22M12 6L4 6M12 6L20 6M4 6L2 14C2 15.1046 2.89543 16 4 16C5.10457 16 6 15.1046 6 14L4 6ZM20 6L18 14C18 15.1046 18.8954 16 20 16C21.1046 16 22 15.1046 22 14L20 6ZM9 22L15 22" stroke="#FF7A35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#FFFFFF', margin: '0 0 0.5rem 0' }}>Acesso Restrito</h2>
        <p style={{ fontSize: '0.875rem', color: '#D4B896', marginBottom: '2rem' }}>Plataforma exclusiva. Insira seu código de autorização.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError('');
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Código de Acesso"
            style={{
              background: 'rgba(28, 16, 8, 0.6)',
              border: isFocused ? '1px solid #FF7A35' : '1px solid rgba(255, 122, 53, 0.4)',
              color: '#FFFFFF',
              padding: '1rem',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              textAlign: 'center',
              letterSpacing: '0.1em',
              outline: 'none',
              transition: 'border-color 0.2s ease'
            }}
            autoFocus
          />
          {error && <div style={{ color: '#FF4444', fontSize: '0.875rem', marginTop: '-0.5rem' }}>{error}</div>}
          <button 
            type="submit" 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              padding: '1rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              width: '100%',
              borderRadius: '0.5rem',
              background: 'linear-gradient(135deg, #FF7A35 0%, #E8631A 100%)',
              color: '#FFFFFF',
              border: 'none',
              cursor: 'pointer',
              boxShadow: isHovered ? '0 6px 20px rgba(255, 122, 53, 0.5)' : '0 4px 15px rgba(255, 122, 53, 0.3)',
              transform: isHovered ? 'translateY(-2px)' : 'none',
              transition: 'all 0.2s ease-in-out'
            }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
