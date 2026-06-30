import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, ChevronRight, Shield, Fingerprint, Key, Bell, Eye, Smartphone } from 'lucide-react';

export function PrivacySecurity() {
  const [, setLocation] = useLocation();
  const [toggles, setToggles] = useState({
    biometric: true,
    appLock: true,
    txnAlerts: true,
    fraudAlerts: true,
    activityNotif: false,
    dataSaving: false,
  });

  const toggle = (key: keyof typeof toggles) => setToggles(t => ({ ...t, [key]: !t[key] }));

  const Toggle = ({ id }: { id: keyof typeof toggles }) => (
    <button onClick={() => toggle(id)}
      className={`w-12 h-6 rounded-full transition-all duration-200 relative shrink-0 ${toggles[id] ? 'bg-[#1565C0]' : 'bg-gray-200'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${toggles[id] ? 'left-7' : 'left-1'}`} />
    </button>
  );

  const sections = [
    {
      title: 'Authentication',
      items: [
        { icon: Key, label: 'Change MPIN', sub: 'Update your 4-digit app PIN', color: '#1A73E8', action: () => {} },
        { icon: Key, label: 'Change UPI PIN', sub: 'Update your bank UPI PIN', color: '#34A853', action: () => {} },
        { icon: Fingerprint, label: 'Biometric Login', sub: 'Use fingerprint/face to unlock', color: '#9C27B0', toggle: 'biometric' },
        { icon: Shield, label: 'App Lock', sub: 'Require auth every time app opens', color: '#F57C00', toggle: 'appLock' },
      ],
    },
    {
      title: 'Alerts & Notifications',
      items: [
        { icon: Bell, label: 'Transaction Alerts', sub: 'Get notified for every payment', color: '#EA4335', toggle: 'txnAlerts' },
        { icon: Shield, label: 'Fraud Alerts', sub: 'Alerts for suspicious activity', color: '#1A73E8', toggle: 'fraudAlerts' },
        { icon: Bell, label: 'Account Activity', sub: 'Login and account change alerts', color: '#34A853', toggle: 'activityNotif' },
      ],
    },
    {
      title: 'Privacy',
      items: [
        { icon: Eye, label: 'Data Saving Mode', sub: 'Reduce data usage on slow networks', color: '#00897B', toggle: 'dataSaving' },
        { icon: Smartphone, label: 'Linked Devices', sub: '2 devices connected', color: '#5C6BC0', action: () => {} },
        { icon: Eye, label: 'Privacy Policy', sub: 'How we handle your data', color: '#9C27B0', action: () => {} },
        { icon: Shield, label: 'Terms of Service', sub: 'Our terms & conditions', color: '#1A73E8', action: () => {} },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation('/profile')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Privacy & Security</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
        {/* Security score */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0">
              <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E5E7EB" strokeWidth="3"/>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#34A853" strokeWidth="3"
                  strokeDasharray="83 17" strokeLinecap="round"/>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-black text-gray-900">83</span>
              </div>
            </div>
            <div className="flex-1">
              <p className="font-black text-gray-900 text-lg">Security Score</p>
              <p className="text-[#34A853] font-bold text-sm">Good</p>
              <p className="text-xs text-gray-400 mt-1">Enable biometrics to reach 100</p>
            </div>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-[#34A853]" style={{ width: '83%' }} />
          </div>
        </div>

        {sections.map(section => (
          <div key={section.title}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">{section.title}</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
              {section.items.map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label}
                    className="flex items-center gap-3 px-4 py-3.5"
                    onClick={'action' in item && item.action ? item.action : undefined}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: item.color + '18' }}>
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                      <p className="text-xs text-gray-400">{item.sub}</p>
                    </div>
                    {'toggle' in item && item.toggle ? (
                      <Toggle id={item.toggle as keyof typeof toggles} />
                    ) : (
                      <ChevronRight size={16} className="text-gray-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center py-2">
          <p className="text-xs text-gray-400">🛡️ Secured by Google Play Protect & UPI</p>
        </div>
      </div>
    </div>
  );
}
