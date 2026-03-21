import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function PlayerCard({ player, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.07 }}
      className="card p-4 flex items-center gap-4"
      id={`player-card-${player.id}`}
    >
      {/* Avatar */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-white text-sm flex-shrink-0"
        style={{ background: `${player.color}33`, border: `2px solid ${player.color}40` }}
      >
        {player.avatar}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-white font-semibold text-sm truncate">{player.name}</h4>
          <span className="text-white/40 text-xs">•</span>
          <span className="text-white/50 text-xs">{player.distance}</span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs">{player.sportEmoji}</span>
          <span className="text-white/60 text-xs">{player.sport}</span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: `${player.color}22`, color: player.color }}
          >
            {player.level}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <Zap size={10} className="text-accent-yellow" fill="#FFD700" />
          <span className="text-accent-yellow text-xs font-semibold">{player.xp.toLocaleString()} XP</span>
        </div>
      </div>

      {/* Challenge button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        className="btn-secondary text-xs py-2 px-3 shrink-0"
        id={`challenge-btn-${player.id}`}
      >
        Challenge
      </motion.button>
    </motion.div>
  );
}
