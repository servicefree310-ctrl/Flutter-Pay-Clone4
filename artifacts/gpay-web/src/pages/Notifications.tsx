import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, CheckCheck } from 'lucide-react';

interface Notification {
  id: string;
  type: 'payment' | 'offer' | 'security' | 'reminder' | 'system';
  title: string;
  body: string;
  time: Date;
  isRead: boolean;
  icon: string;
  iconBg: string;
}

const NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'payment', title: 'Payment Successful', body: 'You sent ₹500 to Priya Mehta. UPI Ref: UPI123456789', time: new Date(Date.now() - 15 * 60000), isRead: false, icon: '✅', iconBg: '#E6F4EA' },
  { id: '2', type: 'payment', title: 'Money Received', body: 'Amit Kumar sent you ₹1,200. UPI Ref: UPI987654321', time: new Date(Date.now() - 2 * 3600000), isRead: false, icon: '⬇️', iconBg: '#E8F0FE' },
  { id: '3', type: 'offer', title: 'New Offer!', body: 'Get ₹50 cashback on bill payments above ₹500. Valid till 31 Jul.', time: new Date(Date.now() - 5 * 3600000), isRead: true, icon: '🎁', iconBg: '#FCE4EC' },
  { id: '4', type: 'security', title: 'New Login Detected', body: 'Your account was accessed from Samsung Galaxy S24. Was this you?', time: new Date(Date.now() - 86400000), isRead: false, icon: '🔐', iconBg: '#FFF3E0' },
  { id: '5', type: 'payment', title: 'Recharge Successful', body: 'Jio mobile recharge of ₹299 for +91 9876543210 was successful.', time: new Date(Date.now() - 27 * 3600000), isRead: true, icon: '📱', iconBg: '#E8F0FE' },
  { id: '6', type: 'reminder', title: 'Bill Due Tomorrow', body: 'Your HDFC Credit Card bill of ₹12,450 is due tomorrow. Pay now!', time: new Date(Date.now() - 2 * 86400000), isRead: true, icon: '⏰', iconBg: '#FCE4EC' },
  { id: '7', type: 'offer', title: 'Scratch Card Earned!', body: 'You earned a scratch card from your last transaction. Scratch now!', time: new Date(Date.now() - 3 * 86400000), isRead: true, icon: '🎰', iconBg: '#FFF8E1' },
  { id: '8', type: 'system', title: 'App Update Available', body: 'GPay v2.5.0 is available with new features and security improvements.', time: new Date(Date.now() - 5 * 86400000), isRead: true, icon: '🔄', iconBg: '#F3E5F5' },
  { id: '9', type: 'security', title: 'UPI PIN Changed', body: 'Your UPI PIN was successfully changed. Contact support if not done by you.', time: new Date(Date.now() - 7 * 86400000), isRead: true, icon: '🔑', iconBg: '#E6F4EA' },
  { id: '10', type: 'payment', title: 'Electricity Bill Paid', body: 'MSEB electricity bill of ₹1,450 paid successfully. Consumer: 123456789', time: new Date(Date.now() - 8 * 86400000), isRead: true, icon: '⚡', iconBg: '#FFF8E1' },
];

const TABS = ['All', 'Payments', 'Offers', 'Security'] as const;

function formatTime(d: Date) {
  const diff = Date.now() - d.getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (m < 60) return `${m}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${days}d ago`;
}

export function Notifications() {
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState<typeof TABS[number]>('All');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const filtered = notifications.filter(n => {
    if (tab === 'All') return true;
    if (tab === 'Payments') return n.type === 'payment';
    if (tab === 'Offers') return n.type === 'offer';
    if (tab === 'Security') return n.type === 'security';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-0 px-4 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 flex-1">Notifications</h1>
          {unreadCount > 0 && (
            <button onClick={() => setNotifications(ns => ns.map(n => ({ ...n, isRead: true })))}
              className="flex items-center gap-1 text-xs text-[#1565C0] font-semibold">
              <CheckCheck size={14} /> Mark all read
            </button>
          )}
        </div>
        <div className="flex gap-1 overflow-x-auto hide-scrollbar pb-3">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${tab === t ? 'text-white' : 'bg-gray-100 text-gray-600'}`}
              style={tab === t ? { background: 'linear-gradient(135deg, #1565C0, #1E88E5)' } : {}}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <span className="text-5xl">🔔</span>
            <p className="text-gray-400 text-sm">No notifications here</p>
          </div>
        ) : (
          <div className="p-4 space-y-2">
            {filtered.map(n => (
              <div key={n.id} onClick={() => setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, isRead: true } : x))}
                className={`flex gap-3 p-4 rounded-2xl border cursor-pointer transition-all active:scale-[0.99] ${n.isRead ? 'bg-white border-gray-100' : 'bg-[#EEF2FF] border-[#1565C0]/20'}`}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-xl"
                  style={{ background: n.iconBg }}>
                  {n.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <p className={`text-sm font-bold truncate ${n.isRead ? 'text-gray-800' : 'text-gray-900'}`}>{n.title}</p>
                    <p className="text-[10px] text-gray-400 shrink-0">{formatTime(n.time)}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{n.body}</p>
                </div>
                {!n.isRead && <div className="w-2 h-2 rounded-full bg-[#1565C0] shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
