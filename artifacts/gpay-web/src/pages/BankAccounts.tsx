import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Plus, Check, ChevronRight, Shield, RefreshCw } from 'lucide-react';
import { useApp, BankAccount } from '../store';
import { maskAccountNumber } from '../lib/utils';

function BankCard({ bank, isDefault, onSetDefault }: { bank: BankAccount; isDefault: boolean; onSetDefault: () => void }) {
  return (
    <div className={`rounded-2xl p-4 shadow-sm border-2 transition-all ${isDefault ? 'border-[#1565C0]' : 'border-gray-100 bg-white'}`}
      style={isDefault ? { background: 'linear-gradient(135deg, #EEF2FF, #E8F0FE)' } : {}}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-sm shadow"
            style={{ background: bank.bankLogoColor }}>
            {bank.bankName.split(' ').map(w => w[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm">{bank.bankName}</p>
            <p className="text-xs text-gray-400">{bank.accountType} Account</p>
          </div>
        </div>
        {isDefault && (
          <span className="flex items-center gap-1 bg-[#1565C0] text-white text-[10px] font-bold px-2 py-1 rounded-full">
            <Check size={10} /> Primary
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <p className="font-mono text-gray-700 font-semibold tracking-widest text-sm">
          {maskAccountNumber(bank.accountNumber)}
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
        <span>IFSC: {bank.ifscCode}</span>
        <div className="flex items-center gap-1 text-[#34A853]">
          <Shield size={11} /> UPI Linked
        </div>
      </div>

      <div className="flex gap-2">
        {!isDefault && (
          <button onClick={onSetDefault}
            className="flex-1 py-2 border-2 border-[#1565C0] text-[#1565C0] font-bold text-xs rounded-xl hover:bg-[#EEF2FF] transition-colors">
            Set as Primary
          </button>
        )}
        <button className="flex-1 py-2 bg-gray-100 text-gray-600 font-semibold text-xs rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
          <RefreshCw size={12} /> Sync
        </button>
        <button className="flex-1 py-2 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          Manage UPI
        </button>
      </div>
    </div>
  );
}

export function BankAccounts() {
  const [, setLocation] = useLocation();
  const { state } = useApp();
  const [defaultBank, setDefaultBank] = useState(state.auth.user?.bankAccounts.find(b => b.isDefault)?.id ?? 'b1');
  const banks = state.auth.user?.bankAccounts ?? [];

  const upiIds = ['demo@okicici', 'demo@okhdfcbank', 'demo@oksbi', 'demo@okaxis'];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 flex-1">Bank Accounts & UPI</h1>
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm"
            style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
        {/* Banks */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Linked Banks</p>
          <div className="space-y-3">
            {banks.map(bank => (
              <BankCard key={bank.id} bank={bank} isDefault={bank.id === defaultBank} onSetDefault={() => setDefaultBank(bank.id)} />
            ))}
          </div>
        </div>

        {/* UPI IDs */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">UPI IDs</p>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            {upiIds.map((uid, i) => (
              <div key={uid} className="flex items-center gap-3 px-4 py-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] flex items-center justify-center">
                  <span className="text-[#1565C0] font-black text-xs">@</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{uid}</p>
                  {i === 0 && <p className="text-[10px] text-[#34A853] font-bold">PRIMARY</p>}
                </div>
                <button className="text-gray-400 hover:text-gray-700">
                  <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Add Account */}
        <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-dashed border-gray-200 text-gray-500 font-semibold text-sm hover:bg-gray-50 transition-colors active:scale-[0.99]">
          <Plus size={18} /> Add New Bank Account
        </button>

        {/* Security info */}
        <div className="bg-[#EEF2FF] rounded-2xl p-4 border border-[#1565C0]/15">
          <div className="flex items-start gap-3">
            <Shield size={18} className="text-[#1565C0] shrink-0 mt-0.5" />
            <p className="text-xs text-[#1565C0]/80 leading-relaxed">
              Your bank account details are protected with 256-bit encryption. GPay never stores your UPI PIN or banking credentials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
