import { useState } from 'react';
import { useLocation } from 'wouter';
import { ChevronRight } from 'lucide-react';

const pages = [
  {
    icon: '💸',
    title: 'Send Money Instantly',
    subtitle: 'Transfer money to anyone using their UPI ID, phone number or QR code. Fast, secure and free.',
    gradient: ['#1565C0', '#1E88E5'],
    bg: '#EEF2FF',
  },
  {
    icon: '🧾',
    title: 'Pay Bills & Recharge',
    subtitle: 'Pay electricity, water, gas bills and mobile recharges in seconds. Never miss a due date.',
    gradient: ['#34A853', '#43A047'],
    bg: '#E6F4EA',
  },
  {
    icon: '🔒',
    title: 'Safe & Secure',
    subtitle: 'Bank-grade security with MPIN and UPI PIN protection. Your money is always safe with us.',
    gradient: ['#9C27B0', '#AB47BC'],
    bg: '#F3E5F5',
  },
];

export function Onboarding() {
  const [current, setCurrent] = useState(0);
  const [, setLocation] = useLocation();

  const next = () => {
    if (current < pages.length - 1) setCurrent(c => c + 1);
    else setLocation('/login');
  };

  const page = pages[current];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Skip */}
      <div className="flex justify-end p-5 pt-12">
        <button onClick={() => setLocation('/login')} className="text-sm text-gray-400 font-medium px-3 py-1.5 rounded-full hover:bg-gray-100 transition-colors">
          Skip
        </button>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-8">
        <div className="w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500"
          style={{ background: page.bg }}>
          <div className="w-36 h-36 rounded-full flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${page.gradient[0]}, ${page.gradient[1]})` }}>
            <span className="text-6xl">{page.icon}</span>
          </div>
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold text-gray-900">{page.title}</h1>
          <p className="text-gray-500 text-sm leading-relaxed">{page.subtitle}</p>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {pages.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)}
              className="rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: i === current ? 24 : 8, height: 8,
                background: i === current ? '#1565C0' : '#E0E0E0'
              }} />
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="p-6 pb-10">
        <button onClick={next}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] shadow-lg"
          style={{ background: `linear-gradient(135deg, ${page.gradient[0]}, ${page.gradient[1]})` }}>
          {current < pages.length - 1 ? 'Next' : 'Get Started'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
