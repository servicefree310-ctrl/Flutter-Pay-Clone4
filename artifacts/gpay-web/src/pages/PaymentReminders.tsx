import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Plus, Bell, Trash2, CheckCircle2 } from 'lucide-react';

interface Reminder {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  icon: string;
  status: 'pending' | 'paid' | 'overdue';
}

const DEFAULT_REMINDERS: Reminder[] = [
  { id: 'r1', title: 'HDFC Credit Card', amount: 12450, dueDate: 'Jul 1, 2026', icon: '💳', status: 'overdue' },
  { id: 'r2', title: 'Jio Broadband', amount: 899, dueDate: 'Jul 5, 2026', icon: '📡', status: 'pending' },
  { id: 'r3', title: 'BESCOM Electricity', amount: 1240, dueDate: 'Jul 15, 2026', icon: '⚡', status: 'pending' },
  { id: 'r4', title: 'Netflix Subscription', amount: 649, dueDate: 'Jul 20, 2026', icon: '🎬', status: 'pending' },
  { id: 'r5', title: 'LIC Premium', amount: 4200, dueDate: 'Jun 25, 2026', icon: '🛡️', status: 'paid' },
];

const STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  pending: { bg: '#FFF8E1', text: '#F57C00', label: 'Upcoming' },
  overdue: { bg: '#FFEBEE', text: '#EA4335', label: 'Overdue' },
  paid: { bg: '#E6F4EA', text: '#34A853', label: 'Paid' },
};

function ReminderRow({ reminder, onPay, onDelete }: { reminder: Reminder; onPay: (id: string) => void; onDelete: (id: string) => void }) {
  const style = STATUS_STYLE[reminder.status];
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0"
        style={{ background: style.bg }}>{reminder.icon}</div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">{reminder.title}</p>
        <p className="text-xs text-gray-400">Due: {reminder.dueDate}</p>
        <p className="font-bold text-sm text-gray-800 mt-0.5">₹{reminder.amount.toLocaleString('en-IN')}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: style.bg, color: style.text }}>{style.label}</span>
        <div className="flex gap-1">
          {reminder.status !== 'paid' && (
            <button onClick={() => onPay(reminder.id)} className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center">
              <CheckCircle2 size={14} className="text-green-500" />
            </button>
          )}
          <button onClick={() => onDelete(reminder.id)} className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center">
            <Trash2 size={14} className="text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PaymentReminders() {
  const [, setLocation] = useLocation();
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [showAdd, setShowAdd] = useState(false);
  const [newForm, setNewForm] = useState({ title: '', amount: '', dueDate: '', icon: '💳' });

  const markPaid = (id: string) => setReminders(rs => rs.map(r => r.id === id ? { ...r, status: 'paid' as const } : r));
  const remove = (id: string) => setReminders(rs => rs.filter(r => r.id !== id));

  const addReminder = () => {
    if (!newForm.title || !newForm.amount || !newForm.dueDate) return;
    setReminders(rs => [{
      id: Math.random().toString(36).slice(2),
      title: newForm.title,
      amount: parseFloat(newForm.amount),
      dueDate: newForm.dueDate,
      icon: newForm.icon,
      status: 'pending' as const,
    }, ...rs]);
    setShowAdd(false);
    setNewForm({ title: '', amount: '', dueDate: '', icon: '💳' });
  };

  const overdue = reminders.filter(r => r.status === 'overdue');
  const pending = reminders.filter(r => r.status === 'pending');
  const paid = reminders.filter(r => r.status === 'paid');

  return (
    <div className="h-full flex flex-col bg-gray-50 relative">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 flex-1">Payment Reminders</h1>
          <button onClick={() => setShowAdd(true)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm"
            style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
        {overdue.length > 0 && (
          <div>
            <p className="text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-2 px-1 flex items-center gap-1">
              <Bell size={12} /> {overdue.length} Overdue
            </p>
            <div className="bg-white rounded-2xl shadow-sm border border-red-100 overflow-hidden divide-y divide-red-50">
              {overdue.map(r => <ReminderRow key={r.id} reminder={r} onPay={markPaid} onDelete={remove} />)}
            </div>
          </div>
        )}

        {pending.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">Upcoming</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
              {pending.map(r => <ReminderRow key={r.id} reminder={r} onPay={markPaid} onDelete={remove} />)}
            </div>
          </div>
        )}

        {paid.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">Paid</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50 opacity-60">
              {paid.map(r => <ReminderRow key={r.id} reminder={r} onPay={markPaid} onDelete={remove} />)}
            </div>
          </div>
        )}
      </div>

      {showAdd && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/40">
          <div className="bg-white rounded-t-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">Add Reminder</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-700 text-xl">✕</button>
            </div>
            {[
              { key: 'icon', label: 'Icon (emoji)', placeholder: '💳', type: 'text' },
              { key: 'title', label: 'Bill Name', placeholder: 'e.g. HDFC Credit Card', type: 'text' },
              { key: 'amount', label: 'Amount (₹)', placeholder: '0', type: 'number' },
              { key: 'dueDate', label: 'Due Date', placeholder: 'e.g. Jul 25, 2026', type: 'text' },
            ].map(f => (
              <div key={f.key}>
                <p className="text-xs font-semibold text-gray-500 mb-1.5">{f.label}</p>
                <input type={f.type} placeholder={f.placeholder}
                  value={newForm[f.key as keyof typeof newForm]}
                  onChange={e => setNewForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#1565C0] text-sm transition-all" />
              </div>
            ))}
            <button onClick={addReminder}
              className="w-full py-4 rounded-2xl text-white font-bold transition-all active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
              Add Reminder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
