import { useLocation } from 'wouter';
import { Home, BarChart2, Receipt, User } from 'lucide-react';

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/analytics', icon: BarChart2, label: 'Analytics' },
  { path: '/history', icon: Receipt, label: 'History' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const [location, setLocation] = useLocation();

  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-2 py-2 pb-safe z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location === item.path || (item.path === '/home' && location === '/');
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all relative"
            >
              {isActive && (
                <div className="absolute inset-0 bg-blue-50 rounded-xl" />
              )}
              <div className={`relative z-10 transition-colors ${isActive ? 'text-[#1565C0]' : 'text-gray-400'}`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium z-10 ${isActive ? 'text-[#1565C0]' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
