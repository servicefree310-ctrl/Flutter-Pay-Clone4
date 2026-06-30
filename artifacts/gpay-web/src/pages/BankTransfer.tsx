import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export function BankTransfer() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<'form' | 'confirm'>('form');
  const [form, setForm] = useState({ name: '', account: '', ifsc: '', amount: '', note: '' });

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const isValid = form.name && form.account.length >= 9 && form.ifsc.length === 11 && parseFloat(form.amount) > 0;

  const fields = [
    { key: 'name', label: 'Account Holder Name', placeholder: 'Enter full name', type: 'text' },
    { key: 'account', label: 'Account Number', placeholder: 'Enter account number', type: 'text' },
    { key: 'ifsc', label: 'IFSC Code', placeholder: 'e.g. HDFC0001234', type: 'text' },
    { key: 'amount', label: 'Amount (₹)', placeholder: 'Enter amount', type: 'number' },
    { key: 'note', label: 'Remarks (Optional)', placeholder: 'Transfer purpose', type: 'text' },
  ];

  if (step === 'confirm') return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('form')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Confirm Transfer</h1>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="text-center mb-5">
            <div className="w-16 h-16 rounded-full bg-[#EEF2FF] flex items-center justify-center mx-auto mb-3 text-3xl">🏦</div>
            <p className="text-3xl font-black text-gray-900">{formatCurrency(parseFloat(form.amount))}</p>
            <p className="text-sm text-gray-500 mt-1">to {form.name}</p>
          </div>
          {[
            ['Account Number', '••••' + form.account.slice(-4)],
            ['IFSC Code', form.ifsc.toUpperCase()],
            ['Transfer Type', 'IMPS (Instant)'],
            ['Remarks', form.note || 'Bank Transfer'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5 border-b last:border-0 border-gray-50">
              <span className="text-sm text-gray-500">{k}</span>
              <span className="text-sm font-semibold text-gray-900">{v}</span>
            </div>
          ))}
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3">
          <p className="text-xs text-amber-700 font-medium">⚠️ Demo mode — no actual transfer will occur. Real GPay uses UPI PIN for authorization.</p>
        </div>
        <button onClick={() => setLocation('/home')}
          className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Transfer {formatCurrency(parseFloat(form.amount))}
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
          <h1 className="text-lg font-bold text-gray-900">Bank Transfer (IMPS)</h1>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-3">
        <div className="bg-[#EEF2FF] border border-[#1565C0]/20 rounded-2xl p-3">
          <p className="text-xs text-[#1565C0] font-medium">💡 Funds are transferred instantly via IMPS and credited within seconds.</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
          {fields.map(f => (
            <div key={f.key}>
              <p className="text-xs font-semibold text-gray-500 mb-1.5">{f.label}</p>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.key as keyof typeof form]}
                onChange={update(f.key)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 text-sm font-medium transition-all"
                style={f.key === 'ifsc' ? { textTransform: 'uppercase' } : {}}
              />
            </div>
          ))}
        </div>
        <button onClick={() => isValid && setStep('confirm')} disabled={!isValid}
          className="w-full py-4 rounded-2xl text-white font-bold text-base disabled:opacity-40 transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Proceed
        </button>
      </div>
    </div>
  );
}
