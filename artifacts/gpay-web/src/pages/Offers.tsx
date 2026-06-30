import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Tag, Clock } from 'lucide-react';

const OFFERS = [
  { id: 1, brand: 'Zomato', title: '20% Cashback on Food Orders', desc: 'Pay via GPay & get 20% back up to ₹100 on orders above ₹299. Min 3 orders/week.', validity: '31 Jul 2026', cashback: '₹100', category: 'food', emoji: '🍕', gradient: ['#EA4335', '#C62828'], isNew: true },
  { id: 2, brand: 'Jio', title: '₹50 Cashback on Recharge', desc: 'Get ₹50 cashback on Jio recharge above ₹299. Valid once per user.', validity: '15 Aug 2026', cashback: '₹50', category: 'recharge', emoji: '📱', gradient: ['#1A73E8', '#0D47A1'], isNew: false },
  { id: 3, brand: 'Amazon', title: '₹150 Off on First Purchase', desc: 'Use GPay at Amazon checkout and get ₹150 off on orders above ₹1000.', validity: '30 Jul 2026', cashback: '₹150', category: 'shopping', emoji: '🛍️', gradient: ['#FF9800', '#E65100'], isNew: true },
  { id: 4, brand: 'BookMyShow', title: '₹200 Off on Movie Tickets', desc: 'Book 2+ tickets at BookMyShow via GPay and save ₹200. Valid on weekends.', validity: '31 Jul 2026', cashback: '₹200', category: 'entertainment', emoji: '🎬', gradient: ['#9C27B0', '#6A1B9A'], isNew: false },
  { id: 5, brand: 'Swiggy', title: '₹75 Cashback on 3 Orders', desc: 'Order 3 times from Swiggy via GPay and get ₹75 cashback total.', validity: '20 Aug 2026', cashback: '₹75', category: 'food', emoji: '🍔', gradient: ['#FF5722', '#BF360C'], isNew: false },
  { id: 6, brand: 'GPay Rewards', title: 'Scratch Card on Every Payment', desc: 'Make any payment using GPay and earn scratch cards. Win up to ₹1,000!', validity: 'Ongoing', cashback: 'Up to ₹1,000', category: 'reward', emoji: '🎰', gradient: ['#34A853', '#1B5E20'], isNew: false },
  { id: 7, brand: 'Uber', title: '₹100 Off First 3 Rides', desc: 'Pay for Uber rides with GPay and get ₹100 off on your first 3 rides.', validity: '31 Aug 2026', cashback: '₹100', category: 'travel', emoji: '🚗', gradient: ['#000000', '#424242'], isNew: true },
  { id: 8, brand: 'IRCTC', title: '1% Cashback on Train Tickets', desc: 'Book train tickets on IRCTC via GPay & get 1% cashback. No cap!', validity: '31 Dec 2026', cashback: '1%', category: 'travel', emoji: '🚆', gradient: ['#00897B', '#004D40'], isNew: false },
];

const CATEGORIES = ['all', 'food', 'recharge', 'shopping', 'entertainment', 'travel', 'reward'];

export function Offers() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? OFFERS : OFFERS.filter(o => o.category === filter);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-0 px-4 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setLocation('/home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 flex-1">Offers & Rewards</h1>
          <div className="bg-[#EEF2FF] text-[#1565C0] text-xs font-bold px-3 py-1.5 rounded-full">
            {OFFERS.length} Offers
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-3">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all capitalize ${filter === cat ? 'text-white shadow-sm' : 'bg-gray-100 text-gray-600'}`}
              style={filter === cat ? { background: 'linear-gradient(135deg, #1565C0, #1E88E5)' } : {}}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-3">
        {filtered.map(offer => (
          <div key={offer.id}
            className="relative overflow-hidden rounded-3xl text-white shadow-md active:scale-[0.99] transition-transform cursor-pointer"
            style={{ background: `linear-gradient(135deg, ${offer.gradient[0]}, ${offer.gradient[1]})` }}>
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -mr-8 -mt-8" style={{ background: 'white' }} />
            {offer.isNew && (
              <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-full">
                NEW
              </div>
            )}
            <div className="p-5 relative z-10">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/20 flex items-center justify-center text-2xl shrink-0">
                  {offer.emoji}
                </div>
                <div className="flex-1">
                  <p className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">{offer.brand}</p>
                  <p className="font-black text-lg leading-tight mt-0.5">{offer.title}</p>
                </div>
              </div>
              <p className="text-white/75 text-xs leading-relaxed mb-3">{offer.desc}</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5 border border-white/20">
                  <Tag size={11} />
                  <span className="text-xs font-bold">Cashback: {offer.cashback}</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/60">
                  <Clock size={11} />
                  <span className="text-[10px]">Valid till {offer.validity}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
