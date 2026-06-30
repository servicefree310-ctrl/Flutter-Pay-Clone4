import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Search, Filter, ArrowUpRight, ArrowDownLeft, Smartphone, Receipt, Gift } from 'lucide-react';
import { useApp, Transaction } from '../store';
import { formatCurrency, formatDate } from '../lib/utils';
import { BottomNav } from '../components/BottomNav';

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  sent: { bg: 'bg-red-100', text: 'text-red-500' },
  received: { bg: 'bg-green-100', text: 'text-green-600' },
  recharge: { bg: 'bg-blue-100', text: 'text-blue-600' },
  bill: { bg: 'bg-amber-100', text: 'text-amber-600' },
  cashback: { bg: 'bg-green-100', text: 'text-green-600' },
  failed: { bg: 'bg-gray-100', text: 'text-gray-400' },
};

function TxIcon({ type }: { type: string }) {
  if (type === 'received' || type === 'cashback') return <ArrowDownLeft size={20} />;
  if (type === 'recharge') return <Smartphone size={20} />;
  if (type === 'bill') return <Receipt size={20} />;
  return <ArrowUpRight size={20} />;
}

function TxRow({ tx, onClick }: { tx: Transaction; onClick: () => void }) {
  const c = TYPE_COLORS[tx.type] ?? TYPE_COLORS.sent;
  const isCredit = tx.type === 'received' || tx.type === 'cashback';
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
      <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${c.bg} ${c.text}`}>
        <TxIcon type={tx.type} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">{tx.title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{tx.subtitle}</p>
        <p className="text-[10px] text-gray-300 mt-0.5">{formatDate(tx.dateTime)}</p>
      </div>
      <div className="text-right shrink-0">
        <p className={`font-bold text-sm ${isCredit ? 'text-[#34A853]' : tx.status === 'failed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
          {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
        </p>
        {tx.status !== 'success' && (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${tx.status === 'failed' ? 'bg-red-100 text-red-500' : 'bg-amber-100 text-amber-600'}`}>
            {tx.status}
          </span>
        )}
      </div>
    </button>
  );
}

const FILTERS = ['All', 'Sent', 'Received', 'Recharge', 'Bills', 'Cashback'];

export function History() {
  const { state } = useApp();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = state.transactions.filter(tx => {
    const matchSearch = tx.title.toLowerCase().includes(search.toLowerCase()) || tx.subtitle.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || tx.type === filter.toLowerCase() || (filter === 'Bills' && tx.type === 'bill');
    return matchSearch && matchFilter;
  });

  const totalSent = state.transactions.filter(t => t.type === 'sent' || t.type === 'bill' || t.type === 'recharge').reduce((s, t) => s + t.amount, 0);
  const totalReceived = state.transactions.filter(t => t.type === 'received' || t.type === 'cashback').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="h-full flex flex-col pb-20 bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white pt-12 pb-3 px-4 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <h1 className="text-xl font-bold text-gray-900 flex-1">Transaction History</h1>
          <button className="p-2 rounded-full hover:bg-gray-100"><Filter size={20} className="text-gray-600" /></button>
        </div>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-100 rounded-xl py-2.5 pl-9 pr-4 outline-none text-sm" />
        </div>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${filter === f ? 'text-white shadow-sm' : 'bg-gray-100 text-gray-600'}`}
              style={filter === f ? { background: 'linear-gradient(135deg, #1565C0, #1E88E5)' } : {}}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 mt-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 mb-1">Total Sent</p>
          <p className="font-black text-gray-900 text-base">{formatCurrency(totalSent)}</p>
          <ArrowUpRight size={14} className="text-red-400 mt-1" />
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 mb-1">Total Received</p>
          <p className="font-black text-[#34A853] text-base">{formatCurrency(totalReceived)}</p>
          <ArrowDownLeft size={14} className="text-green-400 mt-1" />
        </div>
      </div>

      {/* List */}
      <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
        {filtered.length > 0
          ? filtered.map(tx => <TxRow key={tx.id} tx={tx} onClick={() => setLocation(`/transaction/${tx.id}`)} />)
          : <p className="text-center text-gray-400 py-10 text-sm">No transactions found</p>
        }
      </div>

      <BottomNav />
    </div>
  );
}
