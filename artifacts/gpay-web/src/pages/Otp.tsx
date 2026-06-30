import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { useApp } from '../store';

export function Otp() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [hasError, setHasError] = useState(false);
  const [, setLocation] = useLocation();
  const { dispatch } = useApp();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => setTimer(p => p > 0 ? p - 1 : 0), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setHasError(false);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
    if (newOtp.every(d => d !== '') && index === 5 && value) {
      setTimeout(handleComplete, 200);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleComplete = () => {
    dispatch({ type: 'LOGIN', payload: { phone: '9876543210' } });
    setLocation('/set-mpin');
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (text.length === 6) {
      setOtp(text.split(''));
      setTimeout(handleComplete, 200);
    }
    e.preventDefault();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-4 pt-12 flex items-center">
        <button onClick={() => setLocation('/login')} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="px-6 flex-1 flex flex-col mt-2">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify phone</h1>
        <p className="text-gray-500 mb-8 text-sm">
          OTP sent to <span className="font-semibold text-gray-900">+91 98765 43210</span>
        </p>

        <div className="flex justify-between gap-2 mb-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className={`w-12 h-14 text-center text-2xl font-bold border-2 rounded-xl outline-none transition-all bg-gray-50 focus:bg-white ${
                hasError
                  ? 'border-[#EA4335] bg-red-50'
                  : digit
                  ? 'border-[#1565C0] bg-[#EEF2FF]'
                  : 'border-gray-200 focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20'
              }`}
            />
          ))}
        </div>

        {hasError && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <span className="text-red-500 text-sm">❌ Incorrect OTP. Please try again.</span>
          </div>
        )}

        <p className="text-xs text-gray-400 text-center mb-4">Demo: any 6 digits work</p>

        <div className="flex justify-center text-sm">
          {timer > 0 ? (
            <span className="text-gray-500">Resend OTP in <span className="font-bold text-gray-900">00:{timer.toString().padStart(2, '0')}</span></span>
          ) : (
            <button onClick={() => setTimer(30)} className="text-[#1565C0] font-bold underline">Resend OTP</button>
          )}
        </div>

        <div className="mt-6 p-4 bg-[#EEF2FF] rounded-2xl border border-[#1565C0]/15">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1565C0]/12 flex items-center justify-center shrink-0">
              <span className="text-[#1565C0] text-xs font-bold">ℹ</span>
            </div>
            <p className="text-xs text-[#1565C0]/80 leading-relaxed">This is a demo app. Enter any 6 digits to proceed. No real OTP is sent.</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <button onClick={handleComplete} disabled={otp.some(d => d === '')}
          className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Verify
        </button>
      </div>
    </div>
  );
}
