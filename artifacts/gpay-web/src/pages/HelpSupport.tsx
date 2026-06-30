import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, ChevronRight, ChevronDown, MessageCircle, Phone, Mail } from 'lucide-react';

const FAQS = [
  { q: 'How do I send money to someone?', a: 'Go to Home → Send Money. You can send via UPI ID, mobile number, or by scanning a QR code. Enter the amount and tap Pay.' },
  { q: 'What is UPI and how does it work?', a: 'UPI (Unified Payments Interface) is a real-time payment system that allows instant money transfers between bank accounts using a Virtual Payment Address (VPA). No IFSC code or account number needed.' },
  { q: 'How do I set or change my UPI PIN?', a: 'Go to Profile → Bank Accounts & UPI → tap your bank → Change UPI PIN. You\'ll need your debit card\'s last 6 digits and expiry date.' },
  { q: 'What if my transaction failed but money was deducted?', a: 'Failed transactions are auto-reversed within 3-5 business days. If not, contact your bank. You can also raise a dispute via Transactions → Report an Issue.' },
  { q: 'How do I change my MPIN?', a: 'Go to Profile → Privacy & Security → Change MPIN. You\'ll need to verify with your old MPIN first.' },
  { q: 'Is GPay safe to use?', a: 'Yes! GPay uses bank-grade 256-bit encryption, UPI PIN verification, and MPIN authentication. Your bank credentials are never stored on our servers.' },
  { q: 'How do I add a new bank account?', a: 'Go to Profile → Bank Accounts & UPI → Add New Account. Your bank account will be auto-detected using your registered mobile number.' },
  { q: 'What are the transaction limits?', a: 'UPI allows up to ₹1 lakh per transaction and ₹1 lakh per day by default. Some banks allow higher limits. Contact your bank for more details.' },
];

const CONTACT_OPTIONS = [
  { icon: MessageCircle, label: 'Chat with us', sub: 'Available 24/7', color: '#1A73E8', bg: '#E8F0FE' },
  { icon: Phone, label: 'Call Support', sub: '1800-123-4567', color: '#34A853', bg: '#E6F4EA' },
  { icon: Mail, label: 'Email us', sub: 'support@gpay.app', color: '#9C27B0', bg: '#F3E5F5' },
];

export function HelpSupport() {
  const [, setLocation] = useLocation();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Help & Support</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-5">
        {/* Hero */}
        <div className="rounded-3xl p-5 text-center"
          style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
          <span className="text-5xl">🤝</span>
          <h2 className="text-xl font-black text-white mt-3">How can we help?</h2>
          <p className="text-white/70 text-sm mt-1">We're here to assist you 24/7</p>
          <div className="mt-4 flex bg-white/10 border border-white/20 rounded-xl overflow-hidden">
            <input placeholder="Search for help..." className="flex-1 bg-transparent text-white placeholder:text-white/50 px-4 py-3 outline-none text-sm" />
            <button className="px-4 py-3 text-white/70 hover:text-white">🔍</button>
          </div>
        </div>

        {/* Contact options */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Contact Us</p>
          <div className="grid grid-cols-3 gap-3">
            {CONTACT_OPTIONS.map(opt => {
              const Icon = opt.icon;
              return (
                <button key={opt.label}
                  className="flex flex-col items-center gap-2 bg-white rounded-2xl p-3 shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: opt.bg }}>
                    <Icon size={20} style={{ color: opt.color }} />
                  </div>
                  <p className="text-xs font-bold text-gray-800">{opt.label}</p>
                  <p className="text-[10px] text-gray-400">{opt.sub}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick actions */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Quick Actions</p>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            {[
              { icon: '💰', label: 'Track failed transaction', sub: 'Check refund status' },
              { icon: '🔒', label: 'Block UPI ID', sub: 'Report fraudulent UPI' },
              { icon: '📊', label: 'Dispute a charge', sub: 'Raise a dispute' },
              { icon: '📋', label: 'Account statement', sub: 'Download transaction history' },
            ].map(item => (
              <button key={item.label} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xl shrink-0">{item.icon}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.sub}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Frequently Asked Questions</p>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            {FAQS.map((faq, i) => (
              <div key={i}>
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
                  <p className="text-sm font-semibold text-gray-900 flex-1 pr-4">{faq.q}</p>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform shrink-0 ${expandedFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-4 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-3 bg-gray-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center py-2">
          <p className="text-xs text-gray-400">GPay Support • Version 2.5.0</p>
          <p className="text-xs text-gray-300 mt-1">Available 24×7 • Secured by UPI</p>
        </div>
      </div>
    </div>
  );
}
