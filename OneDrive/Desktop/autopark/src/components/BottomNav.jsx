import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Calendar, Activity, Users, User } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/discover', icon: Compass, label: 'Discover', id: 'nav-discover' },
  { path: '/activities', icon: Calendar, label: 'Activities', id: 'nav-activities' },
  { path: '/tracker', icon: Activity, label: 'Tracker', id: 'nav-tracker', center: true },
  { path: '/community', icon: Users, label: 'Community', id: 'nav-community' },
  { path: '/profile', icon: User, label: 'Profile', id: 'nav-profile' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const current = location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
      style={{
        background: 'rgba(6,13,31,0.92)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 -4px 32px rgba(0,0,0,0.5)',
      }}
    >
      <div className="flex items-end justify-around px-2 pt-2" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        {NAV_ITEMS.map((item) => {
          const isActive = current === item.path || (item.path !== '/discover' && current.startsWith(item.path));
          const Icon = item.icon;

          if (item.center) {
            return (
              <button
                key={item.path}
                id={item.id}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center -mt-5 px-2 no-select"
              >
                <motion.div
                  whileTap={{ scale: 0.88 }}
                  className="relative w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, #C8FF00, #FF6B9D)'
                      : 'linear-gradient(135deg, #7a3015, #7a2040)',
                    boxShadow: isActive
                      ? '0 0 28px rgba(200,255,0,0.65)'
                      : '0 0 12px rgba(200,255,0,0.25)',
                  }}
                >
                  <Icon size={22} color="white" strokeWidth={2.5} />
                </motion.div>
                <span
                  className="text-[10px] mt-1 font-semibold"
                  style={{ color: isActive ? '#FF9A66' : 'rgba(255,255,255,0.5)' }}
                >
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.path}
              id={item.id}
              onClick={() => navigate(item.path)}
              className="bottom-nav-item no-select"
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="flex flex-col items-center gap-1"
              >
                <div className="relative">
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.5 : 1.8}
                    color={isActive ? '#C8FF00' : 'rgba(255,255,255,0.4)'}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#C8FF00' }}
                    />
                  )}
                </div>
                <span
                  className="text-[10px] font-semibold transition-colors duration-200"
                  style={{ color: isActive ? '#C8FF00' : 'rgba(255,255,255,0.4)' }}
                >
                  {item.label}
                </span>
              </motion.div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
