import { useState } from 'react';
import { useLocation } from 'wouter';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../store';

function Numpad({ onPress, onBack }: { onPress: (v: string) => void; onBack: () => void }) {
  const keys = ['1','2','3','4','5','6','7','8','9','','0','⌫'];
  return (
    <div className="grid grid-cols-3 gap-3 px-6 mt-4">
      {keys.map((k, i) => (
        k === '' ? <div key={i} /> :
        <button key={i} onClick={() => k === '⌫' ? onBack() : onPress(k)}
          className={`py-4 rounded-2xl text-xl font-semibold transition-all active:scale-95 ${k === '⌫' ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'}`}>
          {k}
        </button>
      ))}
    </div>
  );
}

export function Mpin() {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [, setLocation] = useLocation();
  const { dispatch } = useApp();

  const handlePress = (v: string) => {
    if (pin.length >= 4) return;
    const next = pin + v;
    setPin(next);
    setHasError(false);
    if (next.length === 4) {
      setTimeout(() => {
        // Demo: any 4-digit pin works
        dispatch({ type: 'VERIFY_MPIN' });
        setLocation('/home');
      }, 300);
    }
  };

  const handleBack = () => { setPin(p => p.slice(0, -1)); setHasError(false); };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-14 pb-6 text-center"
        style={{ background: 'linear-gradient(180deg, #1565C0 0%, #0D47A1 100%)' }}>
        <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🔒</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Welcome back!</h1>
        <p className="text-white/70 text-sm mt-1">Enter your 4-digit MPIN</p>
      </div>

      <div className="flex-1 flex flex-col">
        {/* PIN dots */}
        <div className="flex gap-4 justify-center mt-8">
          {[0,1,2,3].map(i => (
            <div key={i} className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center text-2xl font-bold transition-all ${
              i < pin.length ? 'bg-[#1565C0] border-[#1565C0] text-white scale-110' : 'bg-gray-50 border-gray-200'
            }`}>
              {i < pin.length ? (showPin ? pin[i] : '●') : ''}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center px-8 mt-3">
          <span className="text-xs text-gray-400">Demo: any 4 digits</span>
          <button onClick={() => setShowPin(s => !s)} className="p-2 text-gray-400 hover:text-gray-600">
            {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {hasError && (
          <div className="mx-6 mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-center">
            <p className="text-red-500 text-sm font-medium">Incorrect MPIN. Try again.</p>
          </div>
        )}

        <Numpad onPress={handlePress} onBack={handleBack} />

        <div className="mt-6 text-center">
          <button className="text-[#1565C0] text-sm font-semibold underline" onClick={() => setLocation('/login')}>
            Forgot MPIN?
          </button>
        </div>
      </div>
    </div>
  );
}
