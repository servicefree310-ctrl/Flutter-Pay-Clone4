import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { ArrowLeft, ChevronDown, Loader2 } from 'lucide-react';
import { useApp, generateId } from '../store';
import { formatCurrency, getInitials, getAvatarColor } from '../lib/utils';

const QUICK_AMOUNTS = [200, 500, 1000, 2000];

export function Payment() {
  const params = useParams<{ contactId: string }>();
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [, setLocation] = useLocation();
  const { state, dispatch } = useApp();

  const contact = state.contacts.find(c => c.id === params.contactId)
    ?? { id: 'ext', name: 'Unknown', phone: '', upiId: params.contactId ?? 'pay@upi', avatarColor: '#1A73E8', isRecent: false, isFavorite: false };

  const color = contact.avatarColor ?? getAvatarColor(contact.name);
  const hasAmount = amount && parseFloat(amount) > 0;

  const handlePay = async () => {
    if (!hasAmount) return;
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 2000));

    const txId = generateId();
    const tx = {
      id: txId,
      title: contact.name,
      subtitle: note || 'Payment',
      amount: parseFloat(amount),
      type: 'sent' as const,
      status: 'success' as const,
      dateTime: new Date(),
      receiverUpiId: contact.upiId,
      upiTransactionId: 'UPI' + Math.random().toString().slice(2, 14),
      note,
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: tx });
    dispatch({ type: 'UPDATE_BALANCE', payload: -parseFloat(amount) });
    setIsProcessing(false);
    setLocation(`/pay-success/${txId}`);
  };

  const handleNum = (v: string) => {
    if (v === '.' && amount.includes('.')) return;
    if (amount.includes('.') && amount.split('.')[1]?.length >= 2) return;
    setAmount(a => a + v);
  };
  const handleBack = () => setAmount(a => a.slice(0, -1));

  return (
    <div className="h-full flex flex-col bg-gray-50 relative">
      {/* Header */}
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setLocation('/send')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Payment</h1>
        </div>
        <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shrink-0"
            style={{ background: color }}>
            {getInitials(contact.name)}
          </div>
          <div className="flex-1">
            <p className="font-bold text-gray-900">{contact.name}</p>
            <p className="text-xs text-gray-500">{contact.upiId}</p>
          </div>
        </div>
      </div>

      {/* Amount display */}
      <div className="bg-white mx-4 mt-4 rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
        <p className="text-xs text-gray-400 mb-2 font-medium">ENTER AMOUNT</p>
        <div className="flex items-center justify-center gap-2">
          <span className={`text-4xl font-black ${hasAmount ? 'text-gray-900' : 'text-gray-300'}`}>₹</span>
          <span className={`text-5xl font-black tracking-tight ${hasAmount ? 'text-gray-900' : 'text-gray-300'}`}>
            {amount || '0'}
          </span>
        </div>
        <div className="flex gap-2 mt-4 justify-center flex-wrap">
          {QUICK_AMOUNTS.map(q => (
            <button key={q} onClick={() => setAmount(String(q))}
              className="px-3 py-1.5 rounded-full border border-[#1565C0]/30 text-[#1565C0] text-xs font-semibold hover:bg-[#EEF2FF] transition-colors">
              +₹{q}
            </button>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="mx-4 mt-3">
        <input type="text" value={note} onChange={e => setNote(e.target.value)}
          placeholder="Add a note (optional)"
          className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 shadow-sm" />
      </div>

      {/* Numpad */}
      <div className="grid grid-cols-3 gap-2 px-4 mt-4">
        {[1,2,3,4,5,6,7,8,9,'.',0].map(n => (
          <button key={n} onClick={() => handleNum(String(n))}
            className="py-4 text-2xl font-semibold text-gray-800 bg-white rounded-2xl hover:bg-gray-50 active:bg-gray-100 shadow-sm border border-gray-100 transition-colors">
            {n}
          </button>
        ))}
        <button onClick={handleBack}
          className="py-4 flex items-center justify-center bg-white rounded-2xl hover:bg-gray-50 active:bg-gray-100 shadow-sm border border-gray-100">
          <svg className="w-7 h-7 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 4H8l-7 8 7 8h13a2 2 0 002-2V6a2 2 0 00-2-2z"/><path d="M18 9l-6 6M12 9l6 6"/>
          </svg>
        </button>
      </div>

      {/* Pay button */}
      <div className="p-4 mt-auto">
        <button onClick={handlePay} disabled={!hasAmount || isProcessing}
          className="w-full py-4 rounded-2xl text-white font-bold text-base disabled:opacity-40 transition-all active:scale-[0.98] shadow-lg"
          style={{ background: hasAmount ? 'linear-gradient(135deg, #1565C0, #1E88E5)' : '#9ca3af' }}>
          {isProcessing ? 'Processing...' : `Pay ${hasAmount ? formatCurrency(parseFloat(amount)) : ''}`}
        </button>
        <div className="flex items-center justify-center gap-1 mt-2">
          <span className="text-xs text-gray-400">Paying via</span>
          <span className="text-xs font-semibold text-gray-600">HDFC Bank UPI</span>
          <ChevronDown size={12} className="text-gray-400" />
        </div>
      </div>

      {/* Processing overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-gray-100 mb-4">
            <Loader2 className="w-10 h-10 text-[#1565C0] animate-spin" />
          </div>
          <p className="text-gray-900 font-bold text-lg">Processing payment</p>
          <p className="text-gray-400 text-sm mt-1">Please wait...</p>
        </div>
      )}
    </div>
  );
}
