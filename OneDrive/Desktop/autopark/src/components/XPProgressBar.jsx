import { motion } from 'framer-motion';
import { getLevelInfo } from '../data/mockData';

export default function XPProgressBar({ xp, showDetails = true }) {
  const info = getLevelInfo(xp);
  const nextXP = info.nextLvl ? info.nextLvl.minXP : xp;
  const remaining = nextXP - xp;

  return (
    <div className="space-y-2">
      {showDetails && (
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="level-badge text-xs"
                style={{ background: `${info.color}25`, color: info.color }}
              >
                {info.name}
              </span>
              <span className="text-white/60 text-xs">Lv. {info.level}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-display font-bold text-white text-sm">{xp.toLocaleString()} XP</span>
            {info.nextLvl && (
              <p className="text-white/40 text-xs">{remaining.toLocaleString()} to next level</p>
            )}
          </div>
        </div>
      )}

      <div className="xp-bar-track">
        <motion.div
          className="xp-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: `${info.progress}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        />
      </div>

      {!showDetails && (
        <div className="flex justify-between text-xs text-white/40">
          <span>{xp.toLocaleString()} XP</span>
          {info.nextLvl && <span>{nextXP.toLocaleString()} XP</span>}
        </div>
      )}
    </div>
  );
}
