import { useLocation, useParams } from 'wouter';
import { CheckCircle2, Share2, RotateCcw, Download } from 'lucide-react';
import { useApp } from '../store';
import { formatCurrency } from '../lib/utils';

export function PaymentSuccess() {
  const params = useParams<{ id: string }>();
  const { state } = useApp();
  const [, setLocation] = useLocation();

  const tx = state.transactions.find(t => t.id === params.id) ?? state.transactions[0];
  if (!tx) return null;

  const fmtDate = (d: Date) => new Date(d).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  const rows = [
    { label: 'Sent to', value: tx.title },
    { label: 'UPI ID', value: tx.receiverUpiId },
    { label: 'Transaction ID', value: tx.upiTransactionId ?? 'UPI293847506' },
    { label: 'Date & Time', value: fmtDate(tx.dateTime) },
    { label: 'Status', value: 'Successful' },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Success hero */}
      <div className="bg-white pt-14 pb-6 px-6 text-center border-b border-gray-100">
        <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={56} className="text-[#34A853]" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 mb-1">Payment Successful!</h1>
        <p className="text-4xl font-black text-gray-900 mt-2 mb-1" style={{ letterSpacing: '-1px' }}>
          {formatCurrency(tx.amount)}
        </p>
        <p className="text-sm text-gray-500">to {tx.title}</p>
      </div>

      {/* Details */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {rows.map((row, i) => (
          <div key={i} className={`px-5 py-3.5 flex justify-between items-center ${i < rows.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <span className="text-sm text-gray-500">{row.label}</span>
            <span className={`text-sm font-semibold text-gray-900 max-w-[55%] text-right truncate ${row.label === 'Status' ? 'text-[#34A853]' : ''}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Scratch cards banner */}
      <div className="mx-4 mt-4 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
          <span className="text-xl">🎰</span>
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 text-sm">Earned 2 Scratch Cards!</p>
          <p className="text-xs text-gray-400">Scratch to win exciting rewards</p>
        </div>
        <span className="text-gray-400 text-lg">›</span>
      </div>

      {/* Actions */}
      <div className="mx-4 mt-4 flex gap-3">
        <button onClick={() => {}} className="flex-1 flex flex-col items-center gap-1.5 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-xs font-semibold text-gray-600 hover:bg-gray-50 active:scale-95 transition-all">
          <Share2 size={18} className="text-[#1565C0]" /> Share
        </button>
        <button onClick={() => {}} className="flex-1 flex flex-col items-center gap-1.5 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-xs font-semibold text-gray-600 hover:bg-gray-50 active:scale-95 transition-all">
          <Download size={18} className="text-[#34A853]" /> Receipt
        </button>
        <button onClick={() => setLocation('/send')} className="flex-1 flex flex-col items-center gap-1.5 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-xs font-semibold text-gray-600 hover:bg-gray-50 active:scale-95 transition-all">
          <RotateCcw size={18} className="text-[#9C27B0]" /> Repeat
        </button>
      </div>

      <div className="p-4 mt-auto">
        <button onClick={() => setLocation('/home')}
          className="w-full py-4 rounded-2xl text-white font-bold text-base transition-all active:scale-[0.98] shadow-lg"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Done
        </button>
      </div>
    </div>
  );
}
