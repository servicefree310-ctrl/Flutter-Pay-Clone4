import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Check } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

const OPERATORS = ['Jio', 'Airtel', 'Vi', 'BSNL'];
const CIRCLES = ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Andhra Pradesh'];

const PLANS = [
  { amount: 149, validity: '24 days', data: '1 GB/day', calls: 'Unlimited', sms: '100/day', tag: '' },
  { amount: 239, validity: '28 days', data: '1.5 GB/day', calls: 'Unlimited', sms: '100/day', tag: 'Popular' },
  { amount: 299, validity: '28 days', data: '2 GB/day', calls: 'Unlimited', sms: '100/day', tag: 'Best Value' },
  { amount: 419, validity: '56 days', data: '2 GB/day', calls: 'Unlimited', sms: '100/day', tag: '' },
  { amount: 599, validity: '84 days', data: '2 GB/day', calls: 'Unlimited', sms: '100/day', tag: '' },
  { amount: 719, validity: '84 days', data: '3 GB/day', calls: 'Unlimited', sms: '100/day', tag: '' },
  { amount: 899, validity: '84 days', data: '2.5 GB/day', calls: 'Unlimited + ISD', sms: '100/day', tag: 'Premium' },
];

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  'Popular': { bg: '#E8F0FE', text: '#1A73E8' },
  'Best Value': { bg: '#E6F4EA', text: '#34A853' },
  'Premium': { bg: '#FCE4EC', text: '#E91E63' },
};

export function Recharge() {
  const [, setLocation] = useLocation();
  const [phone, setPhone] = useState('');
  const [operator, setOperator] = useState('Jio');
  const [circle, setCircle] = useState('Karnataka');
  const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
  const [step, setStep] = useState<'form' | 'plans' | 'confirm'>('form');

  if (step === 'confirm' && selectedPlan) return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('plans')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Confirm Recharge</h1>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-50">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-2xl">📱</div>
            <div>
              <p className="font-bold text-gray-900">+91 {phone}</p>
              <p className="text-xs text-gray-400">{operator} • {circle}</p>
            </div>
          </div>
          {[
            ['Plan Amount', formatCurrency(selectedPlan.amount)],
            ['Validity', selectedPlan.validity],
            ['Data', selectedPlan.data],
            ['Calls', selectedPlan.calls],
            ['SMS', selectedPlan.sms],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2">
              <span className="text-sm text-gray-500">{k}</span>
              <span className="text-sm font-semibold text-gray-900">{v}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setLocation('/home')}
          className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Pay {formatCurrency(selectedPlan.amount)}
        </button>
      </div>
    </div>
  );

  if (step === 'plans') return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('form')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">{operator} Plans</h1>
            <p className="text-xs text-gray-400">+91 {phone} • {circle}</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
        {PLANS.map(plan => {
          const isSelected = selectedPlan?.amount === plan.amount;
          const tagStyle = TAG_COLORS[plan.tag];
          return (
            <button key={plan.amount} onClick={() => setSelectedPlan(plan)}
              className={`w-full text-left rounded-2xl border-2 p-4 transition-all relative ${isSelected ? 'border-[#1565C0] bg-[#EEF2FF]' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
              {plan.tag && (
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={tagStyle ? { background: tagStyle.bg, color: tagStyle.text } : {}}>
                  {plan.tag}
                </span>
              )}
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-[#1565C0] border-[#1565C0]' : 'border-gray-300'}`}>
                  {isSelected && <Check size={12} className="text-white" />}
                </div>
                <div className="flex-1">
                  <p className="font-black text-xl text-gray-900">₹{plan.amount}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                    <span className="text-xs text-gray-500">{plan.validity}</span>
                    <span className="text-xs text-[#1A73E8] font-medium">{plan.data}</span>
                    <span className="text-xs text-gray-400">{plan.calls}</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="p-4">
        <button onClick={() => selectedPlan && setStep('confirm')} disabled={!selectedPlan}
          className="w-full py-4 rounded-2xl text-white font-bold text-base disabled:opacity-40 transition-all active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          {selectedPlan ? `Proceed — ${formatCurrency(selectedPlan.amount)}` : 'Select a Plan'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Mobile Recharge</h1>
        </div>
      </div>
      <div className="p-5 space-y-4">
        {/* Phone */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">Mobile Number</p>
          <div className="flex border-2 border-gray-200 rounded-xl focus-within:border-[#1565C0] focus-within:ring-2 focus-within:ring-[#1565C0]/20 overflow-hidden">
            <div className="px-3 py-3.5 bg-gray-50 border-r border-gray-200 text-sm font-medium text-gray-600">+91</div>
            <input type="tel" placeholder="10-digit number" value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="flex-1 px-3 py-3.5 outline-none text-sm font-medium tracking-widest" />
          </div>
        </div>

        {/* Operator */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">Operator</p>
          <div className="grid grid-cols-4 gap-2">
            {OPERATORS.map(op => (
              <button key={op} onClick={() => setOperator(op)}
                className={`py-2 rounded-xl text-xs font-semibold transition-all border-2 ${operator === op ? 'border-[#1565C0] text-[#1565C0] bg-[#EEF2FF]' : 'border-gray-200 text-gray-600 bg-gray-50'}`}>
                {op}
              </button>
            ))}
          </div>
        </div>

        {/* Circle */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">Circle / State</p>
          <select value={circle} onChange={e => setCircle(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1565C0] text-sm font-medium bg-white">
            {CIRCLES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <button onClick={() => phone.length >= 10 && setStep('plans')} disabled={phone.length < 10}
          className="w-full py-4 rounded-2xl text-white font-bold text-base disabled:opacity-40 transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          View Plans
        </button>

        {/* Recent recharges */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3 text-sm">Recent Recharges</h3>
          {[
            { num: '9876543210', op: 'Jio', plan: '₹299', date: '1 Jun' },
            { num: '8765432109', op: 'Airtel', plan: '₹239', date: '15 May' },
          ].map(r => (
            <button key={r.num} onClick={() => { setPhone(r.num); setOperator(r.op); }}
              className="w-full flex items-center gap-3 py-2.5 border-b last:border-0 border-gray-50 hover:bg-gray-50 text-left">
              <div className="w-9 h-9 rounded-full bg-[#EEF2FF] flex items-center justify-center text-sm">📱</div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">+91 {r.num}</p>
                <p className="text-xs text-gray-400">{r.op} • {r.plan}</p>
              </div>
              <span className="text-xs text-gray-400">{r.date}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
