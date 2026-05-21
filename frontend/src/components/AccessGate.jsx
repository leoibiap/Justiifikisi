import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, ArrowRight, ShieldAlert } from 'lucide-react';

const AccessGate = ({ onGranted }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAccess = () => {
      const stored = localStorage.getItem('jst_access');
      if (stored === 'granted_2024') {
        onGranted();
      }
      setLoading(false);
    };
    checkAccess();
  }, [onGranted]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    // Direct comparison for reliable access control
    const CORRECT_CODE = 'JUSTI2024';
    
    if (code.trim() === CORRECT_CODE) {
      localStorage.setItem('jst_access', 'granted_2024');
      onGranted();
    } else {
      setError(true);
      setTimeout(() => setError(true), 500);
      setCode('');
    }
  };

  if (loading) return <div className="bg-black w-screen h-screen" />;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black font-sans overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md px-8 flex flex-col items-center"
      >
        {/* Logo Section */}
        <div className="mb-8 relative">
           <motion.div
             animate={{ rotate: [0, 5, -5, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="w-16 h-16 flex items-center justify-center"
           >
             {/* Simple Golden Scale Icon */}
             <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12">
               <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
               <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
               <path d="M7 21h10" />
               <path d="M12 3v18" />
               <path d="M3 7h18" />
             </svg>
           </motion.div>
        </div>

        <h1 className="text-[#C9A84C] text-2xl font-semibold tracking-[0.2em] mb-2 text-center">
          ACESSO RESTRITO
        </h1>
        <p className="text-gray-500 text-sm mb-10 text-center font-light uppercase tracking-wider">
          Digite o código de acesso para continuar
        </p>

        <form 
          onSubmit={handleSubmit}
          className={`w-full relative ${error ? 'animate-shake' : ''}`}
        >
          <div className="relative group">
            <div className={`absolute inset-y-0 left-4 flex items-center transition-colors ${error ? 'text-red-500' : 'text-gray-600 group-focus-within:text-[#C9A84C]'}`}>
              <Lock size={18} />
            </div>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Código de acesso..."
              className={`w-full bg-[#111] border ${error ? 'border-red-500/50' : 'border-[#333]'} focus:border-[#C9A84C] text-white py-4 pl-12 pr-4 rounded-xl outline-none transition-all placeholder:text-gray-700 tracking-[0.3em]`}
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-2 top-2 h-10 w-10 flex items-center justify-center rounded-lg bg-[#C9A84C] text-black hover:bg-[#D9B85C] transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -bottom-10 inset-x-0 flex items-center justify-center gap-2 text-red-500 text-xs font-medium uppercase tracking-widest"
              >
                <ShieldAlert size={14} />
                Código incorreto. Tente novamente.
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="mt-20 text-[10px] text-gray-700 tracking-[0.5em] uppercase pointer-events-none">
          Justifikisi &copy; 2024
        </div>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

export default AccessGate;
