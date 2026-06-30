import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Zap, Image, Flashlight } from 'lucide-react';

export function ScanPay() {
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState<'scan' | 'generate'>('scan');

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="pt-12 pb-4 px-4 flex items-center justify-between relative z-10">
        <button onClick={() => setLocation('/home')} className="p-2 rounded-full bg-white/10 backdrop-blur">
          <ArrowLeft size={22} className="text-white" />
        </button>
        <div className="flex bg-white/15 rounded-full p-1 backdrop-blur">
          {(['scan', 'generate'] as const).map(t => (
            <button key={t} onClick={() => t === 'generate' ? setLocation('/generate-qr') : setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${tab === t ? 'bg-white text-gray-900' : 'text-white/70'}`}>
              {t === 'scan' ? 'Scan QR' : 'My QR'}
            </button>
          ))}
        </div>
        <button className="p-2 rounded-full bg-white/10 backdrop-blur">
          <Zap size={20} className="text-yellow-300" />
        </button>
      </div>

      {/* Camera viewfinder */}
      <div className="flex-1 relative flex items-center justify-center px-8">
        {/* Camera bg simulation */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900" />

        {/* QR Frame */}
        <div className="relative z-10 w-[260px] h-[260px]">
          <div className="w-full h-full rounded-3xl border-2 border-white/20 relative">
            {/* Corner markers */}
            {[
              'top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'
            ].map((pos, i) => (
              <div key={i} className={`absolute w-8 h-8 ${pos}`}
                style={{
                  borderColor: '#1A73E8',
                  borderStyle: 'solid',
                  borderWidth: 0,
                  [i % 2 === 0 ? 'borderLeftWidth' : 'borderRightWidth']: 3,
                  [i < 2 ? 'borderTopWidth' : 'borderBottomWidth']: 3,
                  borderRadius: i === 0 ? '16px 0 0 0' : i === 1 ? '0 16px 0 0' : i === 2 ? '0 0 0 16px' : '0 0 16px 0',
                }} />
            ))}

            {/* Scan line animation */}
            <div className="absolute inset-2 overflow-hidden rounded-2xl">
              <div className="scan-line absolute left-0 right-0 h-0.5 opacity-80"
                style={{ background: 'linear-gradient(90deg, transparent, #1A73E8, transparent)' }} />
            </div>

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="22" fill="#1A73E8"/>
                  <path d="M24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C31.732 38 38 31.732 38 24H24V10Z" fill="white"/>
                  <circle cx="24" cy="24" r="5" fill="#1A73E8"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-white/70 text-sm">Point camera at a QR code</p>
          <p className="text-white/40 text-xs mt-1">This is a demo — no camera access needed</p>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="px-6 pb-10 pt-4 flex gap-4 bg-gray-900/90">
        <button onClick={() => {}} className="flex-1 flex flex-col items-center gap-2 py-4 bg-white/10 rounded-2xl border border-white/15 backdrop-blur">
          <Image size={22} className="text-white" />
          <span className="text-white text-xs font-medium">From Gallery</span>
        </button>
        <button onClick={() => setLocation('/generate-qr')}
          className="flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border border-[#1A73E8]/30"
          style={{ background: 'linear-gradient(135deg, #1565C020, #1E88E520)' }}>
          <div className="w-8 h-8">
            <svg viewBox="0 0 50 50" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="#1A73E8" strokeWidth="3"/>
              <rect x="29" y="3" width="18" height="18" rx="2" stroke="#1A73E8" strokeWidth="3"/>
              <rect x="3" y="29" width="18" height="18" rx="2" stroke="#1A73E8" strokeWidth="3"/>
              <rect x="8" y="8" width="8" height="8" fill="#1A73E8"/>
              <rect x="34" y="8" width="8" height="8" fill="#1A73E8"/>
              <rect x="8" y="34" width="8" height="8" fill="#1A73E8"/>
              <rect x="29" y="29" width="5" height="5" fill="#1A73E8"/>
              <rect x="36" y="29" width="5" height="5" fill="#1A73E8"/>
              <rect x="29" y="36" width="5" height="5" fill="#1A73E8"/>
              <rect x="36" y="36" width="5" height="5" fill="#1A73E8"/>
            </svg>
          </div>
          <span className="text-[#1A73E8] text-xs font-medium">My QR Code</span>
        </button>
      </div>

      <style>{`
        .scan-line { animation: scanDown 2s linear infinite; }
        @keyframes scanDown {
          0% { top: 0; }
          50% { top: calc(100% - 2px); }
          100% { top: 0; }
        }
      `}</style>
    </div>
  );
}
