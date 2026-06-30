import { useState } from 'react';
import { useLocation } from 'wouter';
import { Bell, Search, Eye, EyeOff, ChevronRight, QrCode, Send, Phone, Landmark, Smartphone, Receipt, Zap, MoreHorizontal, ArrowUpRight, ArrowDownLeft, Gift } from 'lucide-react';
import { useApp } from '../store';
import { formatCurrency, formatDate } from '../lib/utils';
import { BottomNav } from '../components/BottomNav';

const quickActions = [
  { icon: QrCode, label: 'Scan any QR', path: '/scan-pay', color: '#1A73E8', bg: '#E8F0FE' },
  { icon: Send, label: 'Pay contacts', path: '/send', color: '#9C27B0', bg: '#F3E5F5' },
  { icon: Phone, label: 'Pay phone', path: '/send', color: '#34A853', bg: '#E6F4EA' },
  { icon: Landmark, label: 'Bank transfer', path: '/bank-transfer', color: '#F57C00', bg: '#FFF3E0' },
  { icon: Send, label: 'Pay UPI ID', path: '/send', color: '#00897B', bg: '#E0F2F1' },
  { icon: Smartphone, label: 'Recharge', path: '/recharge', color: '#5C6BC0', bg: '#E8EAF6' },
  { icon: Receipt, label: 'Pay bills', path: '/bills', color: '#E91E63', bg: '#FCE4EC' },
  { icon: Zap, label: 'Offers', path: '/offers', color: '#F57C00', bg: '#FFF8E1' },
];

function TxIcon({ type }: { type: string }) {
  if (type === 'received' || type === 'cashback') return <ArrowDownLeft size={22} />;
  if (type === 'recharge') return <Smartphone size={22} />;
  if (type === 'bill') return <Receipt size={22} />;
  if (type === 'cashback') return <Gift size={22} />;
  return <ArrowUpRight size={22} />;
}

export function Home() {
  const { state } = useApp();
  const [, setLocation] = useLocation();
  const [showBalance, setShowBalance] = useState(false);

  const user = state.auth.user;
  const recent = state.transactions.slice(0, 4);

  return (
    <div className="h-full flex flex-col pb-20 overflow-y-auto hide-scrollbar bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white px-5 pt-12 pb-3 shadow-sm flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-base"
            style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
            {user?.name?.[0] ?? 'D'}
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Good morning</p>
            <p className="text-sm font-bold text-gray-900">{user?.name ?? 'Demo User'}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setLocation('/notifications')} className="relative text-gray-600 hover:text-gray-900">
            <Bell size={22} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </button>
          <button className="text-gray-600 hover:text-gray-900"><Search size={22} /></button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Balance Card */}
        <div className="rounded-3xl p-5 text-white relative overflow-hidden shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 100%)' }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 -mr-12 -mt-12" style={{ background: 'white' }} />
          <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full opacity-10 -ml-10 -mb-10" style={{ background: '#4FC3F7' }} />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-3">
              <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium border border-white/20 backdrop-blur-sm">
                HDFC Bank • ••4567
              </div>
              <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" fill="white" fillOpacity="0.9"/>
                <path d="M24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C31.732 38 38 31.732 38 24H24V10Z" fill="#1565C0"/>
                <circle cx="24" cy="24" r="5" fill="white"/>
              </svg>
            </div>
            <p className="text-white/70 text-xs mb-1">Total Balance</p>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-black tracking-tight">
                {showBalance ? formatCurrency(user?.balance ?? 12580.50) : '₹ ••••••'}
              </span>
              <button onClick={() => setShowBalance(s => !s)} className="text-white/60 hover:text-white transition-colors">
                {showBalance ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="flex gap-3">
              <div className="flex-1 bg-white/15 rounded-2xl p-3 border border-white/10">
                <p className="text-white/60 text-xs">This month</p>
                <p className="text-white font-bold text-sm mt-0.5">
                  ↑ {formatCurrency(state.transactions.filter(t => t.type === 'sent' || t.type === 'bill' || t.type === 'recharge').reduce((s, t) => s + t.amount, 0))}
                </p>
              </div>
              <div className="flex-1 bg-white/15 rounded-2xl p-3 border border-white/10">
                <p className="text-white/60 text-xs">Received</p>
                <p className="text-white font-bold text-sm mt-0.5">
                  ↓ {formatCurrency(state.transactions.filter(t => t.type === 'received' || t.type === 'cashback').reduce((s, t) => s + t.amount, 0))}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scan FAB */}
        <button onClick={() => setLocation('/scan-pay')}
          className="w-full py-3.5 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          <QrCode size={20} />
          Scan & Pay
        </button>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} onClick={() => setLocation(action.path)}
                  className="flex flex-col items-center gap-2 active:scale-95 transition-transform">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: action.bg }}>
                    <Icon size={22} style={{ color: action.color }} />
                  </div>
                  <span className="text-[10px] text-gray-600 font-medium text-center leading-tight">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* More services */}
        <button onClick={() => setLocation('/more-services')}
          className="w-full flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-gray-100 active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <MoreHorizontal size={20} className="text-gray-600" />
            </div>
            <span className="font-semibold text-gray-800">More services</span>
          </div>
          <ChevronRight size={18} className="text-gray-400" />
        </button>

        {/* Banner Offer */}
        <div className="rounded-3xl overflow-hidden shadow-sm"
          style={{ background: 'linear-gradient(135deg, #E65100 0%, #BF360C 100%)' }}>
          <div className="p-5 flex items-center gap-4">
            <div className="flex-1">
              <div className="inline-block bg-white/20 px-2 py-0.5 rounded-full text-white text-[10px] font-bold mb-2">🔥 HOT DEAL</div>
              <p className="text-white text-lg font-black">Win up to ₹10,000!</p>
              <p className="text-white/75 text-xs mt-1">Pay any bill & win big rewards</p>
              <button onClick={() => setLocation('/offers')}
                className="mt-3 bg-white text-[#E65100] text-xs font-bold px-4 py-1.5 rounded-full">
                Claim Offer →
              </button>
            </div>
            <span className="text-6xl">🎁</span>
          </div>
        </div>

        {/* Recent transactions */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 flex justify-between items-center border-b border-gray-50">
            <h3 className="font-bold text-gray-900">Recent Activity</h3>
            <button onClick={() => setLocation('/history')} className="text-[#1565C0] text-xs font-semibold">See all</button>
          </div>
          <div className="divide-y divide-gray-50">
            {recent.map(tx => (
              <button key={tx.id} onClick={() => setLocation(`/transaction/${tx.id}`)}
                className="w-full px-5 py-3.5 flex items-center gap-3 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                  tx.type === 'received' || tx.type === 'cashback' ? 'bg-green-100 text-green-600' :
                  tx.status === 'failed' ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-600'
                }`}>
                  <TxIcon type={tx.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{tx.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{formatDate(tx.dateTime)}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`font-bold text-sm ${
                    tx.type === 'received' || tx.type === 'cashback' ? 'text-[#34A853]' :
                    tx.status === 'failed' ? 'text-gray-400 line-through' : 'text-gray-900'
                  }`}>
                    {tx.type === 'received' || tx.type === 'cashback' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </p>
                  {tx.status === 'failed' && <p className="text-[10px] text-red-500 font-medium">Failed</p>}
                  {tx.status === 'pending' && <p className="text-[10px] text-amber-500 font-medium">Pending</p>}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
