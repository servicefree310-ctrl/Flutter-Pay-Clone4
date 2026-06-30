import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { BarChart2, TrendingDown, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useApp } from '../store';
import { formatCurrency } from '../lib/utils';
import { BottomNav } from '../components/BottomNav';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const MONTH_DATA = [8200, 12400, 6800, 15200, 9600, 11800];

const CATEGORIES = [
  { label: 'Food & Dining', color: '#EA4335', pct: 32 },
  { label: 'Shopping', color: '#1A73E8', pct: 24 },
  { label: 'Bills & Utilities', color: '#FBBC04', pct: 20 },
  { label: 'Entertainment', color: '#9C27B0', pct: 14 },
  { label: 'Others', color: '#34A853', pct: 10 },
];

export function Analytics() {
  const { state } = useApp();
  const [, setLocation] = useLocation();
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const sent = state.transactions.filter(t => t.type === 'sent' || t.type === 'bill' || t.type === 'recharge').reduce((s, t) => s + t.amount, 0);
  const received = state.transactions.filter(t => t.type === 'received' || t.type === 'cashback').reduce((s, t) => s + t.amount, 0);
  const avgTx = state.transactions.length ? (sent / state.transactions.filter(t => t.type === 'sent' || t.type === 'bill' || t.type === 'recharge').length) : 0;

  const maxBar = Math.max(...MONTH_DATA);

  return (
    <div className="h-full flex flex-col pb-20 bg-gray-50 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white pt-12 pb-4 px-5 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Spending Analytics</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Overview card */}
        <div className="rounded-3xl p-5 text-white"
          style={{ background: 'linear-gradient(135deg, #1A73E8, #0D47A1)' }}>
          <p className="text-white/70 text-xs font-medium mb-1">This Month</p>
          <p className="text-3xl font-black">{formatCurrency(sent)}</p>
          <p className="text-white/60 text-xs mt-1">Total Spent</p>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[
              { label: 'Received', value: formatCurrency(received), icon: <TrendingUp size={14} /> },
              { label: 'Transactions', value: state.transactions.length, icon: <BarChart2 size={14} /> },
              { label: 'Avg / Txn', value: formatCurrency(avgTx || 0), icon: <ArrowUpRight size={14} /> },
            ].map((s, i) => (
              <div key={i} className="bg-white/15 rounded-2xl p-3 border border-white/10">
                <div className="text-white/60 mb-1">{s.icon}</div>
                <p className="text-white font-bold text-sm">{s.value}</p>
                <p className="text-white/50 text-[10px]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Monthly Spending</h3>
          <div className="flex items-end gap-2 h-32">
            {MONTH_DATA.map((val, i) => {
              const h = Math.max((val / maxBar) * 100, 8);
              const isHovered = hoveredMonth === i;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1"
                  onMouseEnter={() => setHoveredMonth(i)}
                  onMouseLeave={() => setHoveredMonth(null)}>
                  {isHovered && (
                    <div className="bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg whitespace-nowrap">
                      ₹{(val / 1000).toFixed(1)}k
                    </div>
                  )}
                  <div className="w-full rounded-t-xl transition-all duration-200 cursor-pointer"
                    style={{
                      height: `${h}%`,
                      background: isHovered
                        ? 'linear-gradient(180deg, #1565C0, #1E88E5)'
                        : 'linear-gradient(180deg, #E8F0FE, #C5D8FF)',
                    }} />
                  <span className="text-[10px] text-gray-400 font-medium">{MONTHS[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category breakdown (Pie visual) */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Spending by Category</h3>
          {/* Donut visual */}
          <div className="flex items-center gap-6 mb-4">
            <div className="relative w-24 h-24 shrink-0">
              <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
                {CATEGORIES.reduce<{ els: JSX.Element[]; offset: number }>(
                  (acc, cat) => {
                    const dashArr = `${cat.pct} ${100 - cat.pct}`;
                    acc.els.push(
                      <circle key={cat.label} cx="18" cy="18" r="15.9" fill="none"
                        stroke={cat.color} strokeWidth="4"
                        strokeDasharray={dashArr}
                        strokeDashoffset={-acc.offset}
                        strokeLinecap="butt" />
                    );
                    return { els: acc.els, offset: acc.offset + cat.pct };
                  },
                  { els: [], offset: 25 }
                ).els}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-gray-900">{formatCurrency(sent).split('.')[0]}</span>
                <span className="text-[9px] text-gray-400">total</span>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {CATEGORIES.map(cat => (
                <div key={cat.label} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.color }} />
                  <span className="text-xs text-gray-600 flex-1 truncate">{cat.label}</span>
                  <span className="text-xs font-bold text-gray-900">{cat.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3">💡 Insights</h3>
          <div className="space-y-3">
            {[
              { icon: '📉', text: 'You spent 15% less on food this month vs last month.', color: '#E6F4EA', border: '#34A853' },
              { icon: '⚡', text: 'Electricity bill was ₹120 higher than usual this month.', color: '#FFF8E1', border: '#FBBC04' },
              { icon: '🎯', text: 'You are on track with your monthly budget goal of ₹15,000!', color: '#EEF2FF', border: '#1A73E8' },
            ].map((ins, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl border"
                style={{ background: ins.color, borderColor: ins.border + '30' }}>
                <span className="text-lg shrink-0">{ins.icon}</span>
                <p className="text-xs text-gray-700 leading-relaxed">{ins.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
