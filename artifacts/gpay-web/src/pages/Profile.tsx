import { useLocation } from 'wouter';
import { Bell, Settings, ChevronRight, LogOut, CreditCard, User, Shield, HelpCircle, Receipt, Gift, Clock } from 'lucide-react';
import { useApp } from '../store';
import { BottomNav } from '../components/BottomNav';

export function Profile() {
  const { state, dispatch } = useApp();
  const [, setLocation] = useLocation();
  const user = state.auth.user;
  if (!user) return null;

  const initial = user.name[0].toUpperCase();
  const colors = ['#1A73E8', '#34A853', '#9C27B0'];
  const headerColor = colors[user.name.charCodeAt(0) % colors.length];

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', path: '/personal-info', color: '#1A73E8' },
        { icon: CreditCard, label: 'Bank Accounts & UPI', path: '/bank-accounts', color: '#34A853' },
        { icon: Receipt, label: 'All Transactions', path: '/history', color: '#F57C00' },
        { icon: Gift, label: 'Offers & Rewards', path: '/offers', color: '#E91E63' },
        { icon: Clock, label: 'Payment Reminders', path: '/reminders', color: '#9C27B0' },
      ],
    },
    {
      title: 'Security',
      items: [
        { icon: Shield, label: 'Privacy & Security', path: '/privacy-security', color: '#00897B' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', path: '/help-support', color: '#1A73E8' },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col pb-20 bg-gray-50 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white pt-12 pb-3 px-5 shadow-sm flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">Profile</h1>
        <div className="flex gap-2">
          <button onClick={() => setLocation('/notifications')} className="p-2 rounded-full hover:bg-gray-100">
            <Bell size={22} className="text-gray-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Settings size={22} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Profile card */}
        <div className="rounded-3xl p-5 text-white relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${headerColor}, ${headerColor}BB)` }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -mr-8 -mt-8" style={{ background: 'white' }} />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center mb-3">
              <span className="text-4xl font-black text-white">{initial}</span>
            </div>
            <h2 className="text-xl font-black">{user.name}</h2>
            <p className="text-white/70 text-sm mt-0.5">+91 {user.phone}</p>
            <div className="mt-3 bg-white/20 backdrop-blur px-4 py-2 rounded-full border border-white/20">
              <p className="text-xs font-semibold">{user.upiId}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 w-full">
              <div className="bg-white/15 rounded-2xl p-3 border border-white/10">
                <p className="text-white/60 text-[10px]">Balance</p>
                <p className="text-white font-bold text-sm">₹{user.balance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-white/15 rounded-2xl p-3 border border-white/10">
                <p className="text-white/60 text-[10px]">Transactions</p>
                <p className="text-white font-bold text-sm">{state.transactions.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu sections */}
        {menuSections.map(section => (
          <div key={section.title}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">{section.title}</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
              {section.items.map(item => {
                const Icon = item.icon;
                return (
                  <button key={item.label} onClick={() => setLocation(item.path)}
                    className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: item.color + '18' }}>
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <span className="flex-1 font-semibold text-gray-800 text-sm">{item.label}</span>
                    <ChevronRight size={16} className="text-gray-300" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button onClick={() => { dispatch({ type: 'LOGOUT' }); setLocation('/'); }}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-red-100 text-[#EA4335] font-bold hover:bg-red-50 active:scale-[0.98] transition-all">
          <LogOut size={18} />
          Sign Out
        </button>

        <p className="text-center text-xs text-gray-300 pb-2">GPay v2.5.0 • Made with ❤️ in India</p>
      </div>

      <BottomNav />
    </div>
  );
}
