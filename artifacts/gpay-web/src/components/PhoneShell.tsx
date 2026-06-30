import React from 'react';

export function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#E5E7EB] sm:py-8">
      <div className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px] bg-white sm:rounded-[40px] sm:shadow-2xl overflow-hidden flex flex-col sm:border sm:border-gray-300">
        <PhoneStatusBar />
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative hide-scrollbar bg-gray-50">
          {children}
        </div>
      </div>
    </div>
  );
}

function PhoneStatusBar() {
  const [time, setTime] = React.useState(() => {
    const now = new Date();
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
  });

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(`${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`);
    };
    const interval = setInterval(updateTime, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-11 w-full flex justify-between items-center px-6 pt-1 shrink-0 z-50 bg-transparent absolute top-0 pointer-events-none">
      <div className="text-sm font-semibold text-white mix-blend-difference">{time}</div>
      <div className="flex gap-1.5 items-center text-white mix-blend-difference">
        {/* Signal */}
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
          <rect x="1" y="14" width="4" height="6" rx="1" />
          <rect x="7" y="10" width="4" height="10" rx="1" />
          <rect x="13" y="6" width="4" height="14" rx="1" />
          <rect x="19" y="2" width="4" height="18" rx="1" />
        </svg>
        {/* WiFi */}
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {/* Battery */}
        <svg className="w-5 h-3" viewBox="0 0 24 12" fill="currentColor">
          <rect x="0" y="1" width="21" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <rect x="21.5" y="3.5" width="2" height="5" rx="1" fill="currentColor"/>
          <rect x="1.5" y="2.5" width="16" height="7" rx="1" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
}
