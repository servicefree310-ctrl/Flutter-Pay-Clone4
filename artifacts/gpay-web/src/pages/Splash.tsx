import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useApp } from '../store';

export function Splash() {
  const [, setLocation] = useLocation();
  const { state } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!state.auth.isLoggedIn) {
        setLocation('/onboarding');
      } else if (!state.auth.hasMpin) {
        setLocation('/set-mpin');
      } else if (!state.auth.mpinVerified) {
        setLocation('/mpin');
      } else {
        setLocation('/home');
      }
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1565C0 0%, #0A2472 60%, #0D1B6E 100%)' }}>
      {/* Decorative circles */}
      <div className="absolute top-[-80px] right-[-60px] w-[280px] h-[280px] rounded-full opacity-[0.04]" style={{ background: 'white' }} />
      <div className="absolute bottom-[60px] left-[-80px] w-[320px] h-[320px] rounded-full opacity-[0.04]" style={{ background: 'white' }} />
      <div className="absolute top-[160px] left-[-40px] w-[160px] h-[160px] rounded-full" style={{ background: 'rgba(79,195,247,0.08)' }} />

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="w-[108px] h-[108px] rounded-[28px] bg-white flex items-center justify-center shadow-2xl animate-pulse-slow">
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" fill="#1565C0"/>
            <path d="M24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C31.732 38 38 31.732 38 24H24V10Z" fill="white"/>
            <circle cx="24" cy="24" r="5" fill="#1565C0"/>
          </svg>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-black text-white tracking-tight">GPay</h1>
          <p className="text-white/60 text-sm font-medium mt-1 tracking-wider">by Google</p>
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-14 left-0 right-0 flex flex-col items-center gap-3">
        <div className="flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/40"
              style={{ animation: `bounce 1.4s infinite ${i * 0.2}s` }} />
          ))}
        </div>
        <p className="text-white/50 text-xs font-medium">Fast • Safe • Simple</p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        .animate-pulse-slow { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .85; }
        }
      `}</style>
    </div>
  );
}
