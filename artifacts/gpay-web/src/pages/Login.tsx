import { useState } from 'react';
import { useLocation } from 'wouter';

export function Login() {
  const [phone, setPhone] = useState('');
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) setLocation('/otp');
  };

  return (
    <div className="h-full flex flex-col relative bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-white"
        style={{ background: 'linear-gradient(180deg, #1565C0 0%, #0D47A1 100%)' }}>
        <div className="flex flex-col items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="22" fill="#1565C0"/>
              <path d="M24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C31.732 38 38 31.732 38 24H24V10Z" fill="white"/>
              <circle cx="24" cy="24" r="5" fill="#1565C0"/>
            </svg>
          </div>
          <h1 className="text-4xl font-black tracking-tight">GPay</h1>
          <p className="text-white/70 text-sm font-medium">Fast, safe & simple payments</p>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome to GPay</h2>
        <p className="text-gray-400 text-sm mb-6">Enter your phone number to continue</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center border-2 border-gray-200 rounded-2xl focus-within:border-[#1565C0] focus-within:ring-4 focus-within:ring-[#1565C0]/10 transition-all overflow-hidden bg-gray-50">
            <div className="pl-4 pr-3 py-3.5 border-r border-gray-200 flex items-center gap-2 bg-white text-gray-700 font-medium select-none">
              <span className="text-lg">🇮🇳</span>
              <span className="text-sm">+91</span>
            </div>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Phone number"
              className="flex-1 bg-transparent px-4 py-3.5 outline-none text-base tracking-widest text-gray-900 placeholder:text-gray-400 placeholder:tracking-normal font-medium"
              autoFocus
            />
          </div>

          <p className="text-xs text-gray-400 text-center">Demo: Use any 10 digit number</p>

          <button type="submit" disabled={phone.length < 10}
            className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: phone.length >= 10 ? 'linear-gradient(135deg, #1565C0, #1E88E5)' : '#9ca3af' }}>
            Get OTP
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          By continuing you agree to our{' '}
          <span className="text-[#1565C0] font-medium">Terms & Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
