import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, MapPin, SlidersHorizontal, X, Check } from 'lucide-react';
import { VENUES, SPORTS } from '../data/mockData';
import ActivityCard from '../components/ActivityCard';
import { useNavigate } from 'react-router-dom';

const PRICE_FILTERS = ['All', 'Under ₹300', '₹300–₹600', '₹600+'];
const LEVEL_FILTERS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

const NOTIFICATIONS = [
  { id: 'n1', icon: '⚡', title: 'Session Tomorrow!', body: 'Badminton at Arena Sports Complex — 7:00 AM', time: '2h ago', unread: true },
  { id: 'n2', icon: '🏆', title: 'Achievement Unlocked', body: 'You earned the "Speed Demon" badge (+250 XP)', time: '5h ago', unread: true },
  { id: 'n3', icon: '👥', title: 'Player Nearby', body: 'Rahul S. is looking for a doubles partner — Badminton', time: '1d ago', unread: false },
  { id: 'n4', icon: '🔥', title: 'Streak Alert', body: "Don't break your 4-day streak! Book a session today.", time: '1d ago', unread: false },
  { id: 'n5', icon: '🎯', title: 'New Venue Nearby', body: 'AquaSports Swimming Club just opened 4km away', time: '2d ago', unread: false },
];

function NotificationsPanel({ onClose }) {
  const [read, setRead] = useState([]);

  function markRead(id) {
    setRead(r => r.includes(id) ? r : [...r, id]);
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
        initial={{ y: 500 }}
        animate={{ y: 0 }}
        exit={{ y: 500 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full max-w-[430px] rounded-t-3xl overflow-hidden"
        style={{ background: '#10172A', borderTop: '1px solid rgba(255,255,255,0.08)', maxHeight: '80vh' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3"><div className="w-10 h-1 rounded-full bg-white/20" /></div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/6">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-white text-lg">Notifications</h2>
            {NOTIFICATIONS.filter(n => !read.includes(n.id) && n.unread).length > 0 && (
              <span className="w-5 h-5 rounded-full text-xs font-bold text-white flex items-center justify-center"
                style={{ background: '#C8FF00' }}>
                {NOTIFICATIONS.filter(n => !read.includes(n.id) && n.unread).length}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setRead(NOTIFICATIONS.map(n => n.id))} className="text-xs font-semibold" style={{ color: '#FF9A66' }}>
              Mark all read
            </button>
            <motion.button whileTap={{ scale: 0.9 }} onClick={onClose}
              className="w-8 h-8 rounded-xl bg-surface-card flex items-center justify-center"
              id="close-notifications-btn">
              <X size={16} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* List */}
        <div className="overflow-y-auto pb-8">
          {NOTIFICATIONS.map((n, i) => {
            const isUnread = n.unread && !read.includes(n.id);
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => markRead(n.id)}
                className="flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors active:bg-surface-card/50"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: isUnread ? 'rgba(200,255,0,0.04)' : 'transparent' }}
                id={`notification-${n.id}`}
              >
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: 'rgba(200,255,0,0.12)' }}>
                  {n.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-white text-sm font-semibold truncate">{n.title}</p>
                    {isUnread && (
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: '#C8FF00' }} />
                    )}
                  </div>
                  <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{n.body}</p>
                  <p className="text-white/30 text-xs mt-1">{n.time}</p>
                </div>
                {!isUnread && <Check size={14} className="text-white/20 shrink-0 mt-1" />}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Discover() {
  const [query, setQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [showFilters, setShowFilters] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  const filtered = useMemo(() => {
    return VENUES.filter(v => {
      const matchQuery = query === '' || v.name.toLowerCase().includes(query.toLowerCase()) || v.sport.includes(query.toLowerCase());
      const matchSport = selectedSport === 'all' || v.sport === selectedSport;
      const matchLevel = selectedLevel === 'All Levels' || v.level === selectedLevel || v.level === 'All Levels';
      let matchPrice = true;
      if (selectedPrice === 'Under ₹300') matchPrice = v.price < 300;
      else if (selectedPrice === '₹300–₹600') matchPrice = v.price >= 300 && v.price <= 600;
      else if (selectedPrice === '₹600+') matchPrice = v.price > 600;
      return matchQuery && matchSport && matchLevel && matchPrice;
    });
  }, [query, selectedSport, selectedPrice, selectedLevel]);

  return (
    <div className="page-container pb-24">
      <AnimatePresence>
        {showNotifications && <NotificationsPanel onClose={() => setShowNotifications(false)} />}
      </AnimatePresence>

      {/* Header */}
      <div className="px-4 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="text-white/40" />
              <p className="text-white/50 text-sm">Gurgaon, HR</p>
            </div>
            <h1 className="font-display font-black text-2xl text-white">Discover</h1>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowNotifications(true)}
            className="w-10 h-10 rounded-2xl bg-surface-card flex items-center justify-center relative border border-white/8"
            id="notification-btn"
          >
            <Bell size={20} className="text-white" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold text-white flex items-center justify-center"
                style={{ background: '#C8FF00' }}>
                {unreadCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* Search + Filter */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              id="discover-search"
              type="text"
              placeholder="Search sports, venues..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowFilters(!showFilters)}
            className="w-12 h-12 rounded-2xl bg-surface-card flex items-center justify-center border border-white/8 relative shrink-0"
            id="filter-toggle-btn"
          >
            <SlidersHorizontal size={18} style={{ color: showFilters ? '#FF9A66' : 'white' }} />
            {(selectedSport !== 'all' || selectedPrice !== 'All' || selectedLevel !== 'All Levels') && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: '#C8FF00' }} />
            )}
          </motion.button>
        </div>

        {/* Sport chips */}
        <div className="scroll-row mt-3">
          <button
            onClick={() => setSelectedSport('all')}
            className="shrink-0 tag transition-all py-2 px-4"
            style={{
              background: selectedSport === 'all' ? '#C8FF00' : 'rgba(22,36,64,0.8)',
              color: selectedSport === 'all' ? 'white' : 'rgba(255,255,255,0.5)',
            }}
            id="sport-filter-all"
          >
            All Sports
          </button>
          {SPORTS.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSport(selectedSport === s.id ? 'all' : s.id)}
              className="shrink-0 tag transition-all py-2 px-4"
              style={{
                background: selectedSport === s.id ? 'rgba(200,255,0,0.22)' : 'rgba(22,36,64,0.8)',
                color: selectedSport === s.id ? '#FF9A66' : 'rgba(255,255,255,0.5)',
                border: selectedSport === s.id ? '1px solid rgba(200,255,0,0.4)' : '1px solid transparent',
              }}
              id={`sport-filter-${s.id}`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>

        {/* Advanced filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 card p-4 space-y-3 overflow-hidden"
            >
              <div>
                <p className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Price Range</p>
                <div className="flex gap-2 flex-wrap">
                  {PRICE_FILTERS.map(p => (
                    <button key={p} onClick={() => setSelectedPrice(p)}
                      className="tag transition-all py-1.5 px-3"
                      style={{
                        background: selectedPrice === p ? 'rgba(200,255,0,0.2)' : 'rgba(22,36,64,0.8)',
                        color: selectedPrice === p ? '#FF9A66' : 'rgba(255,255,255,0.5)',
                      }}
                      id={`price-filter-${p}`}>{p}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Skill Level</p>
                <div className="flex gap-2 flex-wrap">
                  {LEVEL_FILTERS.map(l => (
                    <button key={l} onClick={() => setSelectedLevel(l)}
                      className="tag transition-all py-1.5 px-3"
                      style={{
                        background: selectedLevel === l ? 'rgba(78,205,196,0.18)' : 'rgba(22,36,64,0.8)',
                        color: selectedLevel === l ? '#4ECDC4' : 'rgba(255,255,255,0.5)',
                      }}
                      id={`level-filter-${l}`}>{l}</button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 space-y-6">
        {/* Featured */}
        {!query && selectedSport === 'all' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden h-44 cursor-pointer"
            onClick={() => navigate('/venue/v1')}
            id="featured-banner"
          >
            <img src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80" alt="Featured" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(200,255,0,0.65) 0%, rgba(255,107,157,0.4) 100%)' }} />
            <div className="absolute inset-0 p-5 flex flex-col justify-end">
              <span className="tag text-xs backdrop-blur-sm w-fit mb-2" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>⭐ Featured</span>
              <h2 className="font-display font-black text-xl text-white leading-tight">Arena Sports Complex</h2>
              <p className="text-white/80 text-xs mt-1">Book badminton courts from ₹350/hr</p>
            </div>
          </motion.div>
        )}

        {/* Sport grid */}
        {!query && selectedSport === 'all' && (
          <div>
            <h2 className="section-title mb-3">Browse by Sport</h2>
            <div className="grid grid-cols-4 gap-3">
              {SPORTS.slice(0, 8).map((s, i) => (
                <motion.button
                  key={s.id}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelectedSport(s.id)}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-surface-card border border-white/5"
                  id={`quick-sport-${s.id}`}
                >
                  <span className="text-2xl">{s.emoji}</span>
                  <span className="text-white/60 text-xs">{s.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">
              {query ? `"${query}"` : selectedSport !== 'all'
                ? `${SPORTS.find(s => s.id === selectedSport)?.label || ''} Venues`
                : 'Nearby Venues'}
            </h2>
            <span className="text-white/40 text-xs">{filtered.length} found</span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-white font-semibold">No venues found</p>
              <p className="text-white/50 text-sm mt-1">Try adjusting filters</p>
              <button
                onClick={() => { setQuery(''); setSelectedSport('all'); setSelectedPrice('All'); setSelectedLevel('All Levels'); }}
                className="btn-secondary mt-4 mx-auto w-fit"
              >
                <X size={14} /> Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((venue, i) => (
                <ActivityCard key={venue.id} venue={venue} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
