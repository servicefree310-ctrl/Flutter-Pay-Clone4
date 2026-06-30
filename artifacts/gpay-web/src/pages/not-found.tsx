import { useLocation } from 'wouter';

export function NotFound() {
  const [, setLocation] = useLocation();
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gray-50 p-8 gap-5 text-center">
      <div className="text-8xl">😕</div>
      <div>
        <h1 className="text-2xl font-black text-gray-900">Page Not Found</h1>
        <p className="text-gray-400 text-sm mt-2">The page you're looking for doesn't exist.</p>
      </div>
      <button onClick={() => setLocation('/home')}
        className="px-8 py-3.5 rounded-2xl text-white font-bold shadow-lg transition-all active:scale-[0.98]"
        style={{ background: 'linear-gradient(135deg, #1565C0, #1E88E5)' }}>
        Go Home
      </button>
    </div>
  );
}
