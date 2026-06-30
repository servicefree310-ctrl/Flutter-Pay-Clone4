import { useLocation, useParams } from 'wouter';
import { ArrowLeft, Copy, RotateCcw, AlertTriangle, Download, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useApp } from '../store';
import { formatCurrency } from '../lib/utils';

export function TransactionDetail() {
  const params = useParams<{ id: string }>();
  const { state } = useApp();
  const [, setLocation] = useLocation();

  const tx = state.transactions.find(t => t.id === params.id);
  if (!tx) return (
    <div className="h-full flex flex-col items-center justify-center">
      <p className="text-gray-500">Transaction not found</p>
      <button onClick={() => setLocation('/history')} className="mt-4 text-[#1565C0] font-semibold">Go back</button>
    </div>
  );

  const fmtDate = (d: Date) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const isCredit = tx.type === 'received' || tx.type === 'cashback';

  const StatusIcon = tx.status === 'success' ? CheckCircle2 : tx.status === 'pending' ? Clock : XCircle;
  const statusColor = tx.status === 'success' ? '#34A853' : tx.status === 'pending' ? '#FBBC04' : '#EA4335';
  const statusBg = tx.status === 'success' ? '#E6F4EA' : tx.status === 'pending' ? '#FFF8E1' : '#FFEBEE';

  const rows = [
    { label: tx.type === 'received' || tx.type === 'cashback' ? 'From' : 'To', value: tx.title },
    { label: 'UPI ID', value: tx.receiverUpiId, copy: true },
    { label: 'Transaction ID', value: tx.upiTransactionId ?? 'UPI293847506', copy: true },
    { label: 'Date & Time', value: fmtDate(tx.dateTime) },
    { label: 'Type', value: tx.type.charAt(0).toUpperCase() + tx.type.slice(1) },
    { label: 'Note', value: tx.note ?? tx.subtitle },
  ];

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/history')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Transaction Details</h1>
        </div>
      </div>

      {/* Amount hero */}
      <div className="bg-white mx-4 mt-4 rounded-3xl p-6 text-center shadow-sm border border-gray-100">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ background: statusBg }}>
          <StatusIcon size={32} style={{ color: statusColor }} />
        </div>
        <p className={`text-4xl font-black tracking-tight ${isCredit ? 'text-[#34A853]' : tx.status === 'failed' ? 'text-gray-400' : 'text-gray-900'}`}>
          {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
        </p>
        <p className="text-sm text-gray-500 mt-1">{tx.subtitle}</p>
        <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: statusBg, color: statusColor }}>
          {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
        </span>
      </div>

      {/* Details */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {rows.map((row, i) => (
          <div key={i} className={`px-5 py-3.5 flex justify-between items-center ${i < rows.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <span className="text-sm text-gray-400">{row.label}</span>
            <div className="flex items-center gap-2 max-w-[60%]">
              <span className="text-sm font-semibold text-gray-900 text-right truncate">{row.value}</span>
              {row.copy && (
                <button onClick={() => copy(row.value)} className="text-[#1565C0] hover:text-[#0D47A1] shrink-0">
                  <Copy size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {[
          { icon: RotateCcw, label: 'Repeat Payment', color: '#1565C0', action: () => setLocation('/send') },
          { icon: AlertTriangle, label: 'Report an Issue', color: '#EA4335', action: () => {} },
          { icon: Download, label: 'Download Receipt', color: '#34A853', action: () => {} },
        ].map((a, i, arr) => (
          <button key={i} onClick={a.action}
            className={`w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${i < arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: a.color + '18' }}>
              <a.icon size={18} style={{ color: a.color }} />
            </div>
            <span className="font-semibold text-gray-800 text-sm">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
