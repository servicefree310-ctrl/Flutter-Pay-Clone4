import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, ChevronRight, Copy, Share2 } from 'lucide-react';
import { useApp, Contact } from '../store';
import { getInitials, getAvatarColor, formatCurrency } from '../lib/utils';

export function RequestMoney() {
  const [, setLocation] = useLocation();
  const { state } = useApp();
  const [step, setStep] = useState<'select' | 'amount'>('select');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  const user = state.auth.user;
  const upiLink = `upi://pay?pa=${user?.upiId}&pn=${encodeURIComponent(user?.name ?? '')}&am=${amount}&tn=${encodeURIComponent(note || 'Money Request')}`;

  if (sent) return (
    <div className="h-full flex flex-col items-center justify-center bg-gray-50 p-6 gap-5">
      <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-5xl">✅</div>
      <div className="text-center">
        <h2 className="text-2xl font-black text-gray-900">Request Sent!</h2>
        <p className="text-gray-500 text-sm mt-2">You requested {formatCurrency(parseFloat(amount))} from <span className="font-semibold text-gray-800">{selectedContact?.name}</span></p>
      </div>
      <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-2">
        {[
          ['To', selectedContact?.name ?? ''],
          ['Amount', formatCurrency(parseFloat(amount))],
          ['Note', note || 'Money Request'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-1.5 border-b last:border-0 border-gray-50">
            <span className="text-sm text-gray-400">{k}</span>
            <span className="text-sm font-semibold text-gray-900">{v}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setLocation('/home')}
        className="w-full py-4 rounded-2xl text-white font-bold transition-all active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
        Done
      </button>
    </div>
  );

  if (step === 'amount') return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('select')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Request Money</h1>
        </div>
      </div>
      <div className="p-5 space-y-4">
        {selectedContact && (
          <div className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-sm border border-gray-100">
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold shrink-0"
              style={{ background: selectedContact.avatarColor ?? getAvatarColor(selectedContact.name) }}>
              {getInitials(selectedContact.name)}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">{selectedContact.name}</p>
              <p className="text-xs text-gray-400">{selectedContact.upiId}</p>
            </div>
          </div>
        )}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 mb-2">REQUEST AMOUNT</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl font-black text-gray-300">₹</span>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              placeholder="0" autoFocus
              className="text-5xl font-black w-40 outline-none text-center border-b-2 border-gray-200 focus:border-[#1565C0] bg-transparent" />
          </div>
          <input type="text" value={note} onChange={e => setNote(e.target.value)}
            placeholder="What's it for? (optional)"
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1565C0] text-sm" />
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs font-semibold text-gray-500 mb-2">Or share your UPI link</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
            <p className="flex-1 text-xs text-gray-500 truncate">{user?.upiId}</p>
            <button className="shrink-0 text-[#1565C0]"><Copy size={16} /></button>
          </div>
        </div>
        <button onClick={() => setSent(true)} disabled={!amount || parseFloat(amount) <= 0}
          className="w-full py-4 rounded-2xl text-white font-bold disabled:opacity-40 transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Send Request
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
          <h1 className="text-xl font-bold text-gray-900">Request Money</h1>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar p-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Select contact</p>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {state.contacts.map(c => (
            <button key={c.id} onClick={() => { setSelectedContact(c); setStep('amount'); }}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                style={{ background: c.avatarColor ?? getAvatarColor(c.name) }}>
                {getInitials(c.name)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm">{c.name}</p>
                <p className="text-xs text-gray-400 truncate">{c.upiId}</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
