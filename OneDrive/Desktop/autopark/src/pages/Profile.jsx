import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS, getLevelInfo, LEVEL_THRESHOLDS } from '../data/mockData';
import XPProgressBar from '../components/XPProgressBar';
import AchievementBadge from '../components/AchievementBadge';
import ContributionGraph from '../components/ContributionGraph';
import { Settings, Edit3, MapPin, Trophy, Flame, Zap, X, Bell, Moon, Shield, HelpCircle, LogOut, ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LEVEL_PATH = [
  { name: 'Rookie', icon: '🌱', color: '#888', xp: 0 },
  { name: 'Beginner', icon: '⚡', color: '#00E87A', xp: 500 },
  { name: 'Intermediate', icon: '🔥', color: '#4ECDC4', xp: 1500 },
  { name: 'Advanced', icon: '💎', color: '#C8FF00', xp: 3000 },
  { name: 'Pro', icon: '🏆', color: '#FF6B9D', xp: 5000 },
  { name: 'Elite', icon: '👑', color: '#FFE66D', xp: 8000 },
  { name: 'Legend', icon: '🌟', color: '#5B8DEF', xp: 12000 },
];

const SETTINGS_ITEMS = [
  { group: 'Preferences', items: [
    { icon: Bell, label: 'Push Notifications', type: 'toggle', defaultOn: true },
    { icon: Moon, label: 'Dark Mode', type: 'toggle', defaultOn: true },
  ]},
  { group: 'Account', items: [
    { icon: Shield, label: 'Privacy & Security', type: 'nav' },
    { icon: HelpCircle, label: 'Help & Support', type: 'nav' },
  ]},
];

function SettingsModal({ onClose }) {
  const [toggles, setToggles] = useState({ 'Push Notifications': true, 'Dark Mode': true });

  function flip(label) {
    setToggles(t => ({ ...t, [label]: !t[label] }));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: 'rgba(6,13,31,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ y: 400 }}
        animate={{ y: 0 }}
        exit={{ y: 400 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full max-w-[430px] rounded-t-3xl overflow-hidden"
        style={{ background: '#10172A', borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
          <h2 className="font-display font-bold text-white text-lg">Settings</h2>
          <motion.button whileTap={{ scale: 0.9 }} onClick={onClose}
            className="w-8 h-8 rounded-xl bg-surface-card flex items-center justify-center">
            <X size={16} className="text-white" />
          </motion.button>
        </div>

        {/* Settings list */}
        <div className="px-5 pb-6 pt-3 space-y-5">
          {SETTINGS_ITEMS.map(group => (
            <div key={group.group}>
              <p className="text-white/40 text-xs uppercase tracking-wider font-semibold mb-2">{group.group}</p>
              <div className="card overflow-hidden divide-y divide-white/5">
                {group.items.map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3 p-4">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: 'rgba(200,255,0,0.15)' }}>
                        <Icon size={16} style={{ color: '#FF9A66' }} />
                      </div>
                      <span className="text-white text-sm font-medium flex-1">{item.label}</span>
                      {item.type === 'toggle' ? (
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => flip(item.label)}
                          className="w-11 h-6 rounded-full transition-colors relative"
                          style={{ background: toggles[item.label] ? '#C8FF00' : 'rgba(255,255,255,0.1)' }}
                          id={`toggle-${item.label.replace(/ /g, '-').toLowerCase()}`}
                        >
                          <motion.div
                            animate={{ x: toggles[item.label] ? 22 : 2 }}
                            className="absolute top-1 w-4 h-4 rounded-full bg-white"
                            transition={{ type: 'spring', stiffness: 500 }}
                          />
                        </motion.button>
                      ) : (
                        <ChevronRight size={16} className="text-white/30" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sign out */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="w-full flex items-center gap-3 p-4 rounded-2xl border border-red-500/20"
            style={{ background: 'rgba(239,68,68,0.08)' }}
            id="sign-out-btn"
          >
            <LogOut size={16} className="text-red-400" />
            <span className="text-red-400 font-medium text-sm">Sign Out</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Profile() {
  const { state } = useApp();
  const { user } = state;
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);
  const lvl = getLevelInfo(user.xp);
  const currentLevelIndex = LEVEL_PATH.findIndex(l => l.name === lvl.name);

  return (
    <div className="page-container pb-24">
      <AnimatePresence>
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </AnimatePresence>

      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(200,255,0,0.12) 0%, transparent 100%)' }} />
        <div className="orb w-48 h-48 opacity-15" style={{ background: '#C8FF00', top: '-4rem', right: '-4rem' }} />
        <div className="orb w-32 h-32 opacity-10" style={{ background: '#4ECDC4', top: '4rem', left: '-2rem' }} />

        <div className="relative z-10 px-4 pt-12 pb-6">
          <div className="flex items-center justify-between mb-5">
            <h1 className="font-display font-black text-2xl text-white">Profile</h1>
            <div className="flex gap-2">
              <motion.button whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-2xl bg-surface-card flex items-center justify-center border border-white/10"
                id="edit-profile-btn">
                <Edit3 size={18} className="text-white" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowSettings(true)}
                className="w-10 h-10 rounded-2xl bg-surface-card flex items-center justify-center border border-white/10"
                id="settings-btn"
              >
                <Settings size={18} className="text-white" />
              </motion.button>
            </div>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <motion.div
                animate={{ boxShadow: ['0 0 20px rgba(200,255,0,0.4)', '0 0 40px rgba(200,255,0,0.7)', '0 0 20px rgba(200,255,0,0.4)'] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="w-20 h-20 rounded-3xl flex items-center justify-center font-display font-black text-2xl text-white"
                style={{ background: 'linear-gradient(135deg, #C8FF00, #FF6B9D)' }}
              >
                {user.avatar}
              </motion.div>
              <div
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-xl flex items-center justify-center font-bold border-2"
                style={{ background: lvl.color, borderColor: '#0D0D0D', fontSize: '11px', color: lvl.level >= 5 ? '#0D0D0D' : 'white' }}
              >
                {lvl.level}
              </div>
            </div>
            <div>
              <h2 className="font-display font-black text-xl text-white">{user.name}</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <MapPin size={12} className="text-white/40" />
                <span className="text-white/50 text-sm">{state.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="level-badge text-xs" style={{ background: `${lvl.color}25`, color: lvl.color }}>
                  {lvl.name}
                </span>
                <div className="flex items-center gap-1">
                  <Flame size={14} style={{ color: '#C8FF00' }} fill="#C8FF00" />
                  <span className="text-xs font-semibold" style={{ color: '#FF9A66' }}>{user.streak} day streak</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* XP Bar */}
        <div className="card p-5">
          <XPProgressBar xp={user.xp} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Trophy, label: 'Sessions', value: user.sessionsCompleted, color: '#FFE66D' },
            { icon: Zap, label: 'Total XP', value: user.xp.toLocaleString(), color: '#C8FF00' },
            { icon: Flame, label: 'Best Streak', value: `${user.longestStreak}d`, color: '#FF6B9D' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card p-3 text-center">
              <Icon size={16} style={{ color }} className="mx-auto mb-1" />
              <div className="font-display font-black text-lg text-white">{value}</div>
              <div className="text-white/40 text-xs">{label}</div>
            </div>
          ))}
        </div>

        {/* Contribution Graph Heatmap */}
        <ContributionGraph />

        {/* Level Journey */}
        <div className="card p-5">
          <h2 className="section-title mb-5">Level Journey</h2>
          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-white/8" />
            <div
              className="absolute left-6 top-6 w-0.5 transition-all duration-1000"
              style={{
                height: `${(currentLevelIndex / (LEVEL_PATH.length - 1)) * 100}%`,
                background: 'linear-gradient(180deg, #C8FF00, #FF6B9D)',
              }}
            />
            <div className="space-y-4">
              {LEVEL_PATH.map((node, i) => {
                const isReached = i <= currentLevelIndex;
                const isCurrent = i === currentLevelIndex;
                return (
                  <motion.div
                    key={node.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      animate={isCurrent ? {
                        boxShadow: [`0 0 0px ${node.color}00`, `0 0 20px ${node.color}90`, `0 0 0px ${node.color}00`]
                      } : {}}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 relative z-10 border-2"
                      style={{
                        background: isReached ? `${node.color}22` : 'rgba(22,36,64,0.5)',
                        borderColor: isReached ? node.color : 'rgba(255,255,255,0.08)',
                      }}
                    >
                      {isReached ? node.icon : <div className="w-3 h-3 rounded-full bg-white/15" />}
                    </motion.div>
                    <div className="flex-1">
                      <div className={`font-bold text-sm ${isReached ? 'text-white' : 'text-white/25'}`}>{node.name}</div>
                      <div className="text-white/30 text-xs">{node.xp.toLocaleString()} XP</div>
                    </div>
                    {isCurrent && (
                      <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: `${node.color}22`, color: node.color }}>
                        You are here
                      </span>
                    )}
                    {isReached && !isCurrent && <span className="text-xs font-semibold" style={{ color: '#00E87A' }}>✓ Done</span>}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="section-title mb-3">Sports Played</h2>
          <div className="flex flex-wrap gap-2">
            {user.sportsPlayed.map(s => (
              <span key={s} className="tag-primary py-2 px-4 text-sm">{s}</span>
            ))}
          </div>
        </div>

        <div className="pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Achievements</h2>
            <button className="text-sm font-semibold" style={{ color: '#FF9A66' }} onClick={() => navigate('/tracker')}>
              See All
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {ACHIEVEMENTS.filter(a => a.unlocked).map((a, i) => (
              <AchievementBadge key={a.id} achievement={a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
