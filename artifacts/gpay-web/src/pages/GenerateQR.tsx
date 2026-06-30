import { useLocation } from 'wouter';
import { ArrowLeft, Share2, Download } from 'lucide-react';
import { useApp } from '../store';

export function GenerateQR() {
  const [, setLocation] = useLocation();
  const { state } = useApp();
  const user = state.auth.user;

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">My QR Code</h1>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6">
        {/* QR Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 w-full max-w-xs">
          <div className="flex flex-col items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
                <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="22" fill="white"/>
                  <path d="M24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C31.732 38 38 31.732 38 24H24V10Z" fill="#1565C0"/>
                  <circle cx="24" cy="24" r="5" fill="white"/>
                </svg>
              </div>
              <span className="font-black text-gray-900">GPay</span>
            </div>

            {/* QR Code (SVG simulation) */}
            <div className="relative p-3 bg-white border-2 border-gray-900 rounded-2xl">
              <svg width="180" height="180" viewBox="0 0 50 50" fill="none">
                {/* Corners */}
                <rect x="2" y="2" width="12" height="12" rx="1.5" fill="none" stroke="#111" strokeWidth="1.5"/>
                <rect x="36" y="2" width="12" height="12" rx="1.5" fill="none" stroke="#111" strokeWidth="1.5"/>
                <rect x="2" y="36" width="12" height="12" rx="1.5" fill="none" stroke="#111" strokeWidth="1.5"/>
                {/* Filled corners */}
                <rect x="5" y="5" width="6" height="6" rx="0.5" fill="#111"/>
                <rect x="39" y="5" width="6" height="6" rx="0.5" fill="#111"/>
                <rect x="5" y="39" width="6" height="6" rx="0.5" fill="#111"/>
                {/* Data dots - random pattern */}
                {[
                  [18,2],[20,2],[22,2],[18,4],[22,4],[20,6],[18,8],[20,8],[22,8],
                  [2,18],[4,18],[6,18],[2,22],[6,22],[2,26],[4,26],[6,26],
                  [18,18],[20,18],[22,18],[26,18],[18,20],[26,20],[18,22],[20,22],[22,22],[26,22],
                  [18,26],[22,26],[26,26],[20,28],[24,28],[26,28],
                  [30,18],[32,18],[34,18],[36,18],[38,18],[40,18],[42,18],[44,18],[46,18],
                  [30,20],[34,20],[38,20],[42,20],[46,20],
                  [30,22],[32,22],[34,22],[36,22],[38,22],[40,22],[42,22],[44,22],
                  [32,24],[36,24],[40,24],[44,24],
                  [30,26],[34,26],[38,26],[42,26],[46,26],
                  [30,28],[32,28],[36,28],[40,28],[44,28],[46,28],
                  [18,30],[20,30],[24,30],[26,30],
                  [2,30],[4,30],[6,30],[2,32],[6,32],[2,34],[4,34],[6,34],
                  [18,36],[20,36],[22,36],[24,36],[26,36],[28,36],[30,36],[32,36],
                  [18,38],[22,38],[26,38],[30,38],[34,38],[36,38],[40,38],[44,38],[46,38],
                  [18,40],[20,40],[24,40],[28,40],[32,40],[36,40],[40,40],[44,40],
                  [18,42],[22,42],[26,42],[30,42],[34,42],[38,42],[42,42],[46,42],
                  [18,44],[20,44],[24,44],[28,44],[32,44],[36,44],[40,44],[44,44],[46,44],
                  [18,46],[22,46],[26,46],[30,46],[34,46],[38,46],[42,46],[46,46],
                ].map(([x, y], i) => (
                  <rect key={i} x={x} y={y} width="2" height="2" fill="#111"/>
                ))}
                {/* Center logo */}
                <rect x="21" y="21" width="8" height="8" rx="2" fill="white"/>
                <circle cx="25" cy="25" r="3" fill="#1565C0"/>
                <circle cx="25" cy="25" r="1.5" fill="white"/>
              </svg>
            </div>

            {/* User Info */}
            <div className="text-center">
              <p className="font-black text-gray-900 text-lg">{user?.name ?? 'Demo User'}</p>
              <p className="text-[#1565C0] font-semibold text-sm mt-0.5">{user?.upiId ?? 'demo@okicici'}</p>
            </div>

            {/* UPI IDs */}
            <div className="w-full bg-gray-50 rounded-2xl p-3 space-y-1">
              {['demo@okicici', 'demo@okhdfcbank', 'demo@oksbi'].map((id, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-[#34A853]' : 'bg-gray-300'}`} />
                    <span className="text-xs text-gray-600 font-medium">{id}</span>
                  </div>
                  {i === 0 && <span className="text-[10px] text-[#34A853] font-bold">PRIMARY</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 w-full max-w-xs">
          <button className="flex-1 flex flex-col items-center gap-2 py-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all">
            <Share2 size={20} className="text-[#1565C0]" />
            <span className="text-xs font-semibold text-gray-600">Share</span>
          </button>
          <button className="flex-1 flex flex-col items-center gap-2 py-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all">
            <Download size={20} className="text-[#34A853]" />
            <span className="text-xs font-semibold text-gray-600">Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}
