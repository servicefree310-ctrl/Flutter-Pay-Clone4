import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Search, ChevronRight, Star } from 'lucide-react';
import { useApp, Contact } from '../store';
import { getInitials, getAvatarColor } from '../lib/utils';

function ContactRow({ contact, onClick }: { contact: Contact; onClick: () => void }) {
  const color = contact.avatarColor ?? getAvatarColor(contact.name);
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
      <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
        style={{ background: color }}>
        {getInitials(contact.name)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm">{contact.name}</p>
        <p className="text-xs text-gray-400 truncate">{contact.upiId}</p>
      </div>
      {contact.isFavorite && <Star size={14} className="text-amber-400 fill-amber-400 shrink-0" />}
      <ChevronRight size={16} className="text-gray-300 shrink-0" />
    </button>
  );
}

export function SendMoney() {
  const [tab, setTab] = useState<'contacts' | 'upi' | 'phone'>('contacts');
  const [search, setSearch] = useState('');
  const [upiId, setUpiId] = useState('');
  const [phone, setPhone] = useState('');
  const { state } = useApp();
  const [, setLocation] = useLocation();

  const filtered = state.contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );
  const recents = state.contacts.filter(c => c.isRecent);

  const handleUpiPay = () => {
    if (upiId.trim()) {
      const contact = state.contacts.find(c => c.upiId === upiId.trim());
      if (contact) setLocation(`/pay/${contact.id}`);
      else setLocation(`/pay/upi?id=${encodeURIComponent(upiId)}`);
    }
  };

  const handlePhonePay = () => {
    if (phone.length >= 10) {
      const contact = state.contacts.find(c => c.phone === phone);
      if (contact) setLocation(`/pay/${contact.id}`);
      else setLocation(`/pay/phone?num=${phone}`);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-0 px-4 shadow-sm z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setLocation('/home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Send Money</h1>
        </div>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-3">
          {(['contacts', 'upi', 'phone'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg capitalize transition-all ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
              {t === 'upi' ? 'UPI ID' : t === 'phone' ? 'Phone No.' : 'Contacts'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {tab === 'contacts' && (
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search name or number" value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-10 pr-4 outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 shadow-sm text-sm" />
            </div>

            {!search && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3 px-1">Recents</p>
                <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
                  {recents.slice(0, 6).map(c => {
                    const color = c.avatarColor ?? getAvatarColor(c.name);
                    return (
                      <button key={c.id} onClick={() => setLocation(`/pay/${c.id}`)}
                        className="flex flex-col items-center gap-2 min-w-[60px]">
                        <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-white shadow"
                          style={{ background: color }}>
                          {getInitials(c.name)}
                        </div>
                        <span className="text-[10px] text-gray-600 font-medium text-center w-14 truncate">{c.name.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1">
              {search ? 'Results' : 'All Contacts'}
            </p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
              {filtered.length > 0
                ? filtered.map(c => <ContactRow key={c.id} contact={c} onClick={() => setLocation(`/pay/${c.id}`)} />)
                : <p className="text-center text-gray-400 py-8 text-sm">No contacts found</p>
              }
            </div>
          </div>
        )}

        {tab === 'upi' && (
          <div className="p-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p className="text-sm font-semibold text-gray-700 mb-3">Enter UPI ID</p>
              <input type="text" placeholder="name@upi" value={upiId} onChange={e => setUpiId(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20 text-sm font-medium" />
              <p className="text-xs text-gray-400 mt-2">Format: username@bankname</p>
              <button onClick={handleUpiPay} disabled={!upiId.trim()}
                className="w-full mt-4 py-3.5 rounded-xl text-white font-bold disabled:opacity-40 transition-all active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
                Verify & Pay
              </button>
            </div>
            <div className="mt-4 bg-[#EEF2FF] rounded-2xl p-4 border border-[#1565C0]/15">
              <p className="text-xs text-[#1565C0] font-medium">💡 Demo UPI IDs: rahul@okicici, priya@okhdfc, amit@oksbi</p>
            </div>
          </div>
        )}

        {tab === 'phone' && (
          <div className="p-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p className="text-sm font-semibold text-gray-700 mb-3">Enter Mobile Number</p>
              <div className="flex border-2 border-gray-200 rounded-xl focus-within:border-[#1565C0] focus-within:ring-2 focus-within:ring-[#1565C0]/20 overflow-hidden">
                <div className="px-3 py-3.5 bg-gray-50 border-r border-gray-200 text-sm font-medium text-gray-600">+91</div>
                <input type="tel" placeholder="10-digit number" value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 px-3 py-3.5 outline-none text-sm font-medium tracking-widest" />
              </div>
              <button onClick={handlePhonePay} disabled={phone.length < 10}
                className="w-full mt-4 py-3.5 rounded-xl text-white font-bold disabled:opacity-40 transition-all active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
                Pay
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
