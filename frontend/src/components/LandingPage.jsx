/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import useStore from '../lib/store';
import { setCurrentView, loginWithGoogle, logout, registerEmail } from '../lib/actions';
import Logo from './Logo';
import LoginPage from './LoginPage';
import AdminPanel from './AdminPanel';

export default function LandingPage() {
  const user = useStore(state => state.user);
  const isAdmin = useStore(state => state.isAdmin);
  const [showAdmin, setShowAdmin] = React.useState(false);
  const [hoveredBtn, setHoveredBtn] = React.useState(null);

  const handleLogin = async () => {
    await loginWithGoogle();
  };

  const goToLogin = () => {
    setCurrentView('login');
  };

  return (
    <div style={{
      background: 'linear-gradient(180deg, #1A0F00 0%, #2D1500 100%)',
      color: '#FFFFFF',
      fontFamily: 'Inter, system-ui, sans-serif',
      minHeight: '100vh',
      overflowX: 'hidden'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 4rem',
        background: 'rgba(28, 16, 8, 0.9)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        borderBottom: '1px solid rgba(255, 122, 53, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Logo />
          <span style={{ fontWeight: 900, letterSpacing: '-0.05em', fontSize: '1.25rem', color: '#FF7A35' }}>JUSTIFIKISI</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontWeight: 500 }}>Olá, {user.displayName?.split(' ')[0]}</span>
              {isAdmin && (
                <button 
                  onClick={() => setShowAdmin(!showAdmin)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    background: showAdmin ? '#FF7A35' : 'transparent',
                    color: showAdmin ? '#1A0F00' : '#FF7A35',
                    border: '1px solid #FF7A35',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {showAdmin ? 'Editor' : 'Admin'}
                </button>
              )}
              <button 
                onClick={logout}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  background: 'transparent',
                  color: '#D4B896',
                  border: '1px solid #D4B896',
                  cursor: 'pointer'
                }}
              >Sair</button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {isAdmin && (
                <button 
                  onClick={() => setShowAdmin(!showAdmin)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    background: showAdmin ? '#FF7A35' : 'transparent',
                    color: showAdmin ? '#1A0F00' : '#FF7A35',
                    border: '1px solid #FF7A35',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {showAdmin ? 'Editor' : 'Admin'}
                </button>
              )}
              <button 
                onClick={goToLogin}
                onMouseEnter={() => setHoveredBtn('login')}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{
                  background: 'linear-gradient(135deg, #FF7A35 0%, #E8631A 100%)',
                  color: '#FFFFFF',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '0.5rem',
                  fontWeight: 'bold',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: hoveredBtn === 'login' ? '0 6px 20px rgba(255, 122, 53, 0.5)' : '0 4px 15px rgba(255, 122, 53, 0.3)',
                  transform: hoveredBtn === 'login' ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                Acessar Plataforma
              </button>
            </div>
          )}
        </div>
      </header>

      {showAdmin ? (
        <div style={{ padding: '3rem 4rem' }}>
          <AdminPanel />
        </div>
      ) : (
        <main>
          {/* Hero Section */}
          <section className="hero-section" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            minHeight: '80vh',
            alignItems: 'center',
            padding: '0 4rem',
            gap: '4rem'
          }}>
            <div style={{ maxWidth: '540px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255, 122, 53, 0.1)',
                color: '#FF7A35',
                padding: '0.5rem 1rem',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                marginBottom: '2rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                border: '1px solid rgba(255, 122, 53, 0.5)'
              }}>
                <span className="icon">auto_awesome</span> IA Jurídica 2.0
              </div>
              <h1 style={{
                fontSize: '5rem',
                lineHeight: 0.9,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                marginBottom: '2rem'
              }}>
                Advocacia <br />
                <span style={{ color: '#FF7A35' }}>Inteligente.</span>
              </h1>
              <p style={{
                fontSize: '1.25rem',
                lineHeight: 1.5,
                color: '#D4B896',
                marginBottom: '3rem'
              }}>
                A plataforma definitiva para automação de documentos e análise processual no Brasil.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                <button 
                  onClick={() => setCurrentView('home')}
                  onMouseEnter={() => setHoveredBtn('start')}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: '#FF7A35',
                    color: '#FFFFFF',
                    border: '2px solid #FFFFFF',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    boxShadow: hoveredBtn === 'start' ? '0 0 30px rgba(255, 122, 53, 0.8)' : '0 0 20px rgba(255, 122, 53, 0.6)',
                    transform: hoveredBtn === 'start' ? 'scale(1.05) rotate(5deg)' : 'none',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  Começar
                </button>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 'bold', color: '#D4B896', marginBottom: '0.25rem' }}>Disponível agora</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1rem', color: '#E8C547' }}>STF, STJ e TJs</span>
                </div>
              </div>
            </div>
            <div className="hero-visual" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: '100%', height: '400px' }}>
                <div style={{
                  position: 'absolute',
                  top: '10%',
                  left: '0',
                  transform: 'rotate(-5deg)',
                  background: 'rgba(28, 16, 8, 0.9)',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  border: '1px solid rgba(255, 122, 53, 0.3)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  zIndex: 10
                }}>
                  <div style={{ width: '40px', height: '40px', background: 'rgba(255, 122, 53, 0.08)', borderRadius: '10px', display: 'grid', placeItems: 'center', color: '#FF7A35' }}>
                    <span className="icon">gavel</span>
                  </div>
                  <div style={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#FFFFFF' }}>Petição Inicial Gerada</div>
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '20%',
                  right: '0',
                  transform: 'rotate(3deg)',
                  background: 'rgba(28, 16, 8, 0.9)',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  border: '1px solid rgba(255, 122, 53, 0.3)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  zIndex: 10
                }}>
                  <div style={{ width: '40px', height: '40px', background: 'rgba(255, 122, 53, 0.08)', borderRadius: '10px', display: 'grid', placeItems: 'center', color: '#FF7A35' }}>
                    <span className="icon">verified</span>
                  </div>
                  <div style={{ fontWeight: 'bold', fontSize: '0.875rem', color: '#FFFFFF' }}>Jurisprudência Encontrada</div>
                </div>
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '300px',
                  height: '300px',
                  background: 'radial-gradient(circle, rgba(255, 122, 53, 0.15) 0%, transparent 70%)',
                  filter: 'blur(40px)'
                }}></div>
              </div>
            </div>
          </section>

          {/* Features - Bento Grid Style */}
          <section className="features-section" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            padding: '4rem'
          }}>
            {[
              { icon: 'description', title: 'Geração de Peças', desc: 'Petições e contratos em segundos.' },
              { icon: 'search', title: 'Datajud', desc: 'Busca automática de processos.' },
              { icon: 'analytics', title: 'Análise IA', desc: 'Riscos e sugestões em PDFs.' }
            ].map((feat, i) => (
              <div key={i} style={{
                background: 'rgba(255, 122, 53, 0.08)',
                backdropFilter: 'blur(10px)',
                padding: '3rem',
                borderRadius: '2rem',
                border: '1px solid rgba(255, 122, 53, 0.3)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s, background 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.background = 'rgba(255, 122, 53, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.background = 'rgba(255, 122, 53, 0.08)';
              }}
              >
                <div style={{ marginBottom: '2rem', color: '#FF7A35', fontSize: '2rem' }}><span className="icon">{feat.icon}</span></div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#FFFFFF' }}>{feat.title}</h3>
                <p style={{ color: '#D4B896', lineHeight: 1.5 }}>{feat.desc}</p>
              </div>
            ))}
          </section>

          <footer style={{
            padding: '4rem',
            borderTop: '1px solid rgba(255, 122, 53, 0.2)',
            background: '#1A0F00'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF7A35', fontWeight: 'bold' }}>
                <Logo />
                <span>JUSTIFIKISI</span>
              </div>
              <div style={{ display: 'flex', gap: '2rem' }}>
                {['Privacidade', 'Termos', 'Contato'].map(link => (
                  <a key={link} href="#" style={{ textDecoration: 'none', color: '#D4B896', fontSize: '0.875rem' }}>{link}</a>
                ))}
              </div>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#D4B896', textAlign: 'center', opacity: 0.5 }}>
              &copy; {new Date().getFullYear()} Justifikisi. Tecnologia para o Direito.
            </div>
          </footer>
        </main>
      )}

      <style>{`
        @media (max-width: 968px) {
          .hero-section { grid-template-columns: 1fr !important; padding: 2rem !important; text-align: center; }
          .hero-visual { display: none !important; }
          .features-section { grid-template-columns: 1fr !important; padding: 2rem !important; }
        }
      `}</style>
    </div>
  );
}
