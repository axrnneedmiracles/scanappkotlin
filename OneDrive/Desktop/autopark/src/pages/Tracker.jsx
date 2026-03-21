import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS, WEEKLY_ACTIVITY, getLevelInfo } from '../data/mockData';
import XPProgressBar from '../components/XPProgressBar';
import AchievementBadge from '../components/AchievementBadge';
import { Flame, Zap, Target, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-card border border-white/10 rounded-xl px-3 py-2 text-xs text-white">
        {payload[0].value} XP
      </div>
    );
  }
  return null;
};

export default function Tracker() {
  const { state } = useApp();
  const { user } = state;
  const lvl = getLevelInfo(user.xp);

  const unlockedCount = ACHIEVEMENTS.filter(a => a.unlocked).length;

  return (
    <div className="page-container pb-24">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="orb w-48 h-48 bg-primary/20 -top-10 -right-10" />
        <div className="orb w-32 h-32 bg-accent-green/10 top-20 -left-8" />
        <div className="px-4 pt-12 pb-6 relative z-10">
          <h1 className="font-display font-black text-2xl text-white">Your Tracker</h1>
          <p className="text-white/50 text-sm mt-1">Level up your game</p>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* XP & Level Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl p-5"
          style={{ background: 'linear-gradient(135deg, #1A1130 0%, #2a1a4a 100%)', border: '1px solid rgba(108,59,245,0.2)' }}
        >
          <div className="orb w-32 h-32 bg-primary/20 -top-8 -right-8" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider">Current Level</p>
                <div className="flex items-center gap-2 mt-1">
                  <h2 className="font-display font-black text-3xl text-white">{lvl.name}</h2>
                  <span className="text-2xl">
                    {lvl.level <= 1 ? '🌱' : lvl.level <= 2 ? '⚡' : lvl.level <= 3 ? '🔥' : lvl.level <= 4 ? '💎' : '👑'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display font-black text-4xl text-gradient">{lvl.level}</div>
                <p className="text-white/40 text-xs">Level</p>
              </div>
            </div>
            <XPProgressBar xp={user.xp} />
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Target, label: 'Sessions Done', value: user.sessionsCompleted, color: '#6C3BF5', sub: 'all time' },
            { icon: Zap, label: 'Total XP', value: `${user.xp.toLocaleString()}`, color: '#FFD700', sub: 'earned' },
            { icon: Flame, label: 'Current Streak', value: `${user.streak} days`, color: '#FF7B3A', sub: 'keep it up!' },
            { icon: TrendingUp, label: 'Sports Played', value: user.sportsPlayed.length, color: '#22D89A', sub: 'unique sports' },
          ].map(({ icon: Icon, label, value, color, sub }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
                  <Icon size={18} style={{ color }} />
                </div>
              </div>
              <div className="font-display font-black text-2xl text-white">{value}</div>
              <div className="text-white/60 text-xs font-medium mt-0.5">{label}</div>
              <div className="text-white/30 text-xs">{sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Streak Calendar */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title">Weekly Streak</h2>
              <p className="text-white/40 text-xs mt-0.5">Longest: {user.longestStreak} days</p>
            </div>
            <div className="flex items-center gap-1.5 bg-accent-orange/10 px-3 py-1.5 rounded-xl">
              <Flame size={16} className="text-accent-orange" fill="#FF7B3A" />
              <span className="text-accent-orange font-bold text-sm">{user.streak}</span>
            </div>
          </div>
          <div className="flex justify-between gap-2">
            {DAYS.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1">
                <div className={`streak-day w-full aspect-square ${user.streakDays[i] ? 'active' : 'inactive'}`}>
                  {user.streakDays[i] ? '🔥' : day}
                </div>
                <span className="text-white/40 text-xs">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="card p-5">
          <h2 className="section-title mb-4">Weekly Activity</h2>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_ACTIVITY} barSize={24}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(108,59,245,0.1)', radius: 8 }} />
                <Bar dataKey="xp" fill="url(#xpGrad)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6C3BF5" />
                    <stop offset="100%" stopColor="#FF4D8B" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Achievements</h2>
            <span className="text-white/40 text-xs">{unlockedCount}/{ACHIEVEMENTS.length} unlocked</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {ACHIEVEMENTS.map((a, i) => (
              <AchievementBadge key={a.id} achievement={a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
