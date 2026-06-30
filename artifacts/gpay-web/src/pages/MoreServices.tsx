import { useLocation } from 'wouter';
import { ArrowLeft, ChevronRight } from 'lucide-react';

const SERVICES = [
  {
    title: 'Payments',
    items: [
      { icon: '💳', label: 'Credit Card Bill', path: '/bills', color: '#1A73E8', bg: '#E8F0FE' },
      { icon: '📊', label: 'Loan Repayment', path: '/bills', color: '#9C27B0', bg: '#F3E5F5' },
      { icon: '🏠', label: 'Rent Payment', path: '/bank-transfer', color: '#F57C00', bg: '#FFF3E0' },
      { icon: '🎓', label: 'Education Fees', path: '/bank-transfer', color: '#00897B', bg: '#E0F2F1' },
    ],
  },
  {
    title: 'Investments & Insurance',
    items: [
      { icon: '📈', label: 'Mutual Funds', path: '/home', color: '#34A853', bg: '#E6F4EA' },
      { icon: '🛡️', label: 'Insurance Premium', path: '/bills', color: '#5C6BC0', bg: '#E8EAF6' },
      { icon: '🏦', label: 'Fixed Deposit', path: '/home', color: '#E91E63', bg: '#FCE4EC' },
      { icon: '💰', label: 'Digital Gold', path: '/home', color: '#FBBC04', bg: '#FFF8E1' },
    ],
  },
  {
    title: 'Travel',
    items: [
      { icon: '✈️', label: 'Flight Tickets', path: '/home', color: '#1A73E8', bg: '#E8F0FE' },
      { icon: '🚆', label: 'Train Tickets', path: '/home', color: '#EA4335', bg: '#FFEBEE' },
      { icon: '🚌', label: 'Bus Tickets', path: '/home', color: '#F57C00', bg: '#FFF3E0' },
      { icon: '🏨', label: 'Hotel Booking', path: '/home', color: '#9C27B0', bg: '#F3E5F5' },
    ],
  },
  {
    title: 'Entertainment & Gaming',
    items: [
      { icon: '🎮', label: 'Gaming Vouchers', path: '/home', color: '#5C6BC0', bg: '#E8EAF6' },
      { icon: '🎵', label: 'Spotify Premium', path: '/home', color: '#34A853', bg: '#E6F4EA' },
      { icon: '🍿', label: 'OTT Subscriptions', path: '/home', color: '#EA4335', bg: '#FFEBEE' },
      { icon: '🎭', label: 'Event Tickets', path: '/home', color: '#9C27B0', bg: '#F3E5F5' },
    ],
  },
  {
    title: 'Shopping',
    items: [
      { icon: '🛒', label: 'Gift Vouchers', path: '/offers', color: '#F57C00', bg: '#FFF3E0' },
      { icon: '🏪', label: 'Grocery Stores', path: '/home', color: '#34A853', bg: '#E6F4EA' },
      { icon: '💊', label: 'Medicines', path: '/home', color: '#EA4335', bg: '#FFEBEE' },
      { icon: '🐾', label: 'Pet Care', path: '/home', color: '#795548', bg: '#EFEBE9' },
    ],
  },
];

export function MoreServices() {
  const [, setLocation] = useLocation();

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">All Services</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
        {SERVICES.map(section => (
          <div key={section.title}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">{section.title}</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-4 gap-0 divide-x divide-gray-50">
                {section.items.map(item => (
                  <button key={item.label} onClick={() => setLocation(item.path)}
                    className="flex flex-col items-center gap-2 py-4 px-2 hover:bg-gray-50 active:scale-95 transition-all">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: item.bg }}>
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-medium text-gray-600 text-center leading-tight">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <span className="text-3xl">🚀</span>
          <p className="font-bold text-gray-900 mt-2">More coming soon!</p>
          <p className="text-xs text-gray-400 mt-1">We're adding new services regularly. Stay tuned!</p>
        </div>
      </div>
    </div>
  );
}
