import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export default function AchievementBadge({ achievement, index = 0 }) {
  const { icon, label, description, unlocked, xp } = achievement;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`achievement-badge cursor-default ${
        unlocked
          ? 'bg-surface-card/80 border border-primary/20'
          : 'bg-surface-dark/60 border border-white/5 opacity-60'
      }`}
    >
      <div className="relative">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{
            background: unlocked
              ? 'linear-gradient(135deg, rgba(108,59,245,0.3), rgba(255,77,139,0.2))'
              : 'rgba(255,255,255,0.05)',
            boxShadow: unlocked ? '0 0 16px rgba(108,59,245,0.3)' : 'none',
          }}
        >
          {unlocked ? icon : <Lock size={18} className="text-white/30" />}
        </div>
        {unlocked && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent-green flex items-center justify-center">
            <span className="text-[8px] font-bold text-surface-dark">✓</span>
          </div>
        )}
      </div>
      <span className={`text-xs font-semibold text-center leading-tight ${unlocked ? 'text-white' : 'text-white/30'}`}>
        {label}
      </span>
      {unlocked && (
        <span className="text-[10px] text-primary-300 font-semibold">+{xp} XP</span>
      )}
    </motion.div>
  );
}
