import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const BILLER_CATEGORIES = [
  {
    label: 'Electricity',
    icon: '⚡',
    color: '#FBBC04',
    bg: '#FFF8E1',
    billers: ['BESCOM', 'MSEDCL', 'TPDDL', 'BSES Rajdhani', 'BSES Yamuna', 'UPPCL', 'KSEB'],
  },
  {
    label: 'Water',
    icon: '💧',
    color: '#1A73E8',
    bg: '#E8F0FE',
    billers: ['BWSSB', 'MCGM', 'Delhi Jal Board', 'HMWSSB'],
  },
  {
    label: 'Gas',
    icon: '🔥',
    color: '#EA4335',
    bg: '#FFEBEE',
    billers: ['Mahanagar Gas', 'Indraprastha Gas', 'Adani Gas', 'GAIL'],
  },
  {
    label: 'Broadband',
    icon: '📡',
    color: '#9C27B0',
    bg: '#F3E5F5',
    billers: ['Jio Fiber', 'Airtel Xstream', 'ACT Fibernet', 'BSNL Broadband'],
  },
  {
    label: 'Credit Card',
    icon: '💳',
    color: '#34A853',
    bg: '#E6F4EA',
    billers: ['HDFC Bank CC', 'ICICI Bank CC', 'SBI Card', 'Axis Bank CC', 'Kotak CC'],
  },
  {
    label: 'Insurance',
    icon: '🛡️',
    color: '#F57C00',
    bg: '#FFF3E0',
    billers: ['LIC', 'HDFC Life', 'SBI Life', 'Max Life Insurance'],
  },
];

export function Bills() {
  const [, setLocation] = useLocation();
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<'cat' | 'biller' | 'form' | 'confirm'>('cat');
  const [biller, setBiller] = useState('');
  const [consumerNo, setConsumerNo] = useState('');
  const [billData, setBillData] = useState<{ amount: number; dueDate: string } | null>(null);

  const category = BILLER_CATEGORIES.find(c => c.label === selected);

  const fetchBill = () => {
    setBillData({ amount: 850 + Math.floor(Math.random() * 1500), dueDate: '15 Aug 2026' });
    setStep('confirm');
  };

  if (step === 'confirm' && billData) return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('form')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Bill Details</h1>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-50">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: category?.bg ?? '#EEF2FF' }}>{category?.icon}</div>
            <div>
              <p className="font-bold text-gray-900">{biller}</p>
              <p className="text-xs text-gray-400">{selected} Bill</p>
            </div>
          </div>
          {[
            ['Consumer Number', consumerNo],
            ['Bill Amount', `₹${billData.amount.toLocaleString('en-IN')}`],
            ['Due Date', billData.dueDate],
            ['Status', 'Pending'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-500">{k}</span>
              <span className={`text-sm font-semibold ${k === 'Status' ? 'text-[#EA4335]' : 'text-gray-900'}`}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setLocation('/home')}
          className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Pay ₹{billData.amount.toLocaleString('en-IN')}
        </button>
      </div>
    </div>
  );

  if (step === 'form') return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('biller')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">{biller}</h1>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">Consumer Number / Customer ID</p>
          <input type="text" placeholder="Enter consumer number" value={consumerNo}
            onChange={e => setConsumerNo(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 text-sm font-medium" />
        </div>
        <button onClick={fetchBill} disabled={!consumerNo}
          className="w-full py-4 rounded-2xl text-white font-bold disabled:opacity-40 transition-all active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Fetch Bill
        </button>
        <p className="text-center text-xs text-gray-400">Demo: enter any consumer number</p>
      </div>
    </div>
  );

  if (step === 'biller') return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('cat')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">{selected}</h1>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {category?.billers.map(b => (
            <button key={b} onClick={() => { setBiller(b); setStep('form'); }}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
              <span className="text-xl">{category.icon}</span>
              <span className="flex-1 font-semibold text-gray-800 text-sm">{b}</span>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>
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
          <h1 className="text-lg font-bold text-gray-900">Pay Bills</h1>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3">
          {BILLER_CATEGORIES.map(cat => (
            <button key={cat.label} onClick={() => { setSelected(cat.label); setStep('biller'); }}
              className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: cat.bg }}>{cat.icon}</div>
              <span className="text-xs font-semibold text-gray-700 text-center">{cat.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3 text-sm">Recent Bills</h3>
          {[
            { name: 'BESCOM', type: 'Electricity', amount: '₹1,240', status: 'Paid', icon: '⚡', color: '#34A853' },
            { name: 'HDFC Bank CC', type: 'Credit Card', amount: '₹5,430', status: 'Due Tomorrow', icon: '💳', color: '#EA4335' },
          ].map(b => (
            <div key={b.name} className="flex items-center gap-3 py-2.5 border-b last:border-0 border-gray-50">
              <span className="text-xl">{b.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{b.name}</p>
                <p className="text-xs text-gray-400">{b.type} • {b.amount}</p>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-full"
                style={{ color: b.color, background: b.color + '18' }}>{b.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
