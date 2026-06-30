import { useState } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Eye, EyeOff, Check } from 'lucide-react';
import { useApp } from '../store';

function PinDots({ filled, showPin, pin }: { filled: number; showPin: boolean; pin: string }) {
  return (
    <div className="flex gap-4 justify-center my-6">
      {[0, 1, 2, 3].map(i => (
        <div key={i}
          className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center text-2xl font-bold transition-all ${
            i < filled
              ? 'bg-[#1565C0] border-[#1565C0] text-white scale-110'
              : 'bg-gray-50 border-gray-200 text-gray-300'
          }`}>
          {i < filled ? (showPin ? pin[i] : '•') : ''}
        </div>
      ))}
    </div>
  );
}

function Numpad({ onPress, onBack }: { onPress: (v: string) => void; onBack: () => void }) {
  const keys = ['1','2','3','4','5','6','7','8','9','','0','⌫'];
  return (
    <div className="grid grid-cols-3 gap-3 px-6 mt-4">
      {keys.map((k, i) => (
        k === '' ? <div key={i} /> :
        <button key={i}
          onClick={() => k === '⌫' ? onBack() : onPress(k)}
          className={`py-4 rounded-2xl text-xl font-semibold transition-all active:scale-95 ${
            k === '⌫' ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
          }`}>
          {k}
        </button>
      ))}
    </div>
  );
}

export function SetMpin() {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [step, setStep] = useState<'enter' | 'confirm'>('enter');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [, setLocation] = useLocation();
  const { dispatch } = useApp();

  const current = step === 'enter' ? pin : confirmPin;
  const setCurrent = step === 'enter' ? setPin : setConfirmPin;

  const handlePress = (v: string) => {
    if (current.length >= 4) return;
    const next = current + v;
    setCurrent(next);
    if (next.length === 4) {
      if (step === 'enter') {
        setTimeout(() => setStep('confirm'), 300);
      } else {
        setTimeout(() => {
          if (next === pin) {
            dispatch({ type: 'SET_MPIN' });
            setLocation('/home');
          } else {
            setError('PINs do not match. Try again.');
            setConfirmPin('');
            setPin('');
            setStep('enter');
          }
        }, 300);
      }
    }
  };

  const handleBack = () => {
    setError('');
    setCurrent(current.slice(0, -1));
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 pt-12 flex items-center justify-between">
        <button onClick={() => step === 'confirm' ? setStep('enter') : setLocation('/login')}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <button onClick={() => setShowPin(s => !s)} className="p-2 rounded-full hover:bg-gray-100">
          {showPin ? <EyeOff className="w-5 h-5 text-gray-500" /> : <Eye className="w-5 h-5 text-gray-500" />}
        </button>
      </div>

      <div className="px-6 mt-2 text-center">
        <div className="w-16 h-16 rounded-full bg-[#EEF2FF] flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">{step === 'enter' ? '🔐' : '✅'}</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          {step === 'enter' ? 'Set your MPIN' : 'Confirm MPIN'}
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          {step === 'enter'
            ? 'Create a 4-digit PIN to secure your account'
            : 'Enter your PIN again to confirm'}
        </p>

        <PinDots filled={current.length} showPin={showPin} pin={current} />

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'enter' || step === 'confirm' ? 'bg-[#1565C0] text-white' : 'bg-gray-200 text-gray-400'}`}>
            {step === 'confirm' ? <Check size={12} /> : '1'}
          </div>
          <div className={`w-8 h-0.5 ${step === 'confirm' ? 'bg-[#1565C0]' : 'bg-gray-200'}`} />
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 'confirm' ? 'bg-[#1565C0] text-white' : 'bg-gray-200 text-gray-400'}`}>2</div>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3 mt-3">
            <span className="text-red-500 text-sm">❌ {error}</span>
          </div>
        )}
      </div>

      <Numpad onPress={handlePress} onBack={handleBack} />

      <div className="px-6 mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-200 mx-6">
        <p className="text-xs text-amber-700 text-center font-medium">⚠️ Remember your MPIN. It cannot be recovered if forgotten.</p>
      </div>
    </div>
  );
}
