import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, X, RotateCcw, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TABS = ['Upcoming', 'Past'];

function SessionCard({ session, onCancel, isPast }) {
  const navigate = useNavigate();
  const statusColors = {
    confirmed: { bg: 'rgba(34,216,154,0.15)', color: '#22D89A', label: '✓ Confirmed' },
    pending: { bg: 'rgba(255,215,0,0.15)', color: '#FFD700', label: '⏳ Pending' },
    cancelled: { bg: 'rgba(255,77,139,0.15)', color: '#FF4D8B', label: '✗ Cancelled' },
  };
  const st = statusColors[session.status] || statusColors.confirmed;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-surface-dark flex items-center justify-center text-2xl">
            {session.sportEmoji}
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">{session.venueName}</h3>
            <p className="text-white/50 text-xs">{session.sport}</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: st.bg, color: st.color }}>
          {st.label}
        </span>
      </div>

      <div className="flex gap-4">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} className="text-white/40" />
          <span className="text-white/60 text-xs">{session.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={12} className="text-white/40" />
          <span className="text-white/60 text-xs">{session.time} • {session.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-3">
        <div>
          <span className="text-white font-bold">₹{session.price}</span>
          {isPast && session.xpEarned && (
            <span className="ml-2 text-accent-yellow text-xs font-semibold">+{session.xpEarned} XP</span>
          )}
        </div>
        <div className="flex gap-2">
          {!isPast && (
            <>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(`/booking/${session.venueId}`)}
                className="btn-secondary text-xs py-2 px-3"
                id={`reschedule-btn-${session.id}`}
              >
                <RotateCcw size={12} /> Reschedule
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => onCancel(session.id)}
                className="w-9 h-9 rounded-xl bg-accent-pink/10 flex items-center justify-center"
                id={`cancel-btn-${session.id}`}
              >
                <X size={14} className="text-accent-pink" />
              </motion.button>
            </>
          )}
          {isPast && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(`/booking/${session.venueId}`)}
              className="btn-secondary text-xs py-2 px-3"
              id={`rebook-btn-${session.id}`}
            >
              Rebook
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function MyActivities() {
  const [tab, setTab] = useState('Upcoming');
  const { state, dispatch } = useApp();

  const sessions = tab === 'Upcoming' ? state.bookings : state.pastBookings;

  return (
    <div className="page-container pb-24">
      <div className="px-4 pt-12 pb-6">
        <h1 className="font-display font-black text-2xl text-white">My Activities</h1>
        <p className="text-white/50 text-sm mt-1">Track your sports journey</p>
      </div>

      {/* Stats row */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Trophy, label: 'Sessions', value: state.user.sessionsCompleted, color: '#FFD700' },
            { icon: Calendar, label: 'Upcoming', value: state.bookings.length, color: '#6C3BF5' },
            { icon: Clock, label: 'Sports', value: state.user.sportsPlayed.length, color: '#22D89A' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card p-3 text-center">
              <Icon size={18} style={{ color }} className="mx-auto mb-1" />
              <div className="font-display font-black text-xl text-white">{value}</div>
              <div className="text-white/50 text-xs">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-4">
        <div className="flex bg-surface-card rounded-2xl p-1">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: tab === t ? 'linear-gradient(135deg, #6C3BF5, #FF4D8B)' : 'transparent',
                color: tab === t ? 'white' : 'rgba(255,255,255,0.4)',
              }}
              id={`activities-tab-${t}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Session list */}
      <div className="px-4 space-y-3">
        {sessions.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">{tab === 'Upcoming' ? '🗓️' : '⚡'}</div>
            <p className="text-white font-semibold">No {tab.toLowerCase()} activities</p>
            <p className="text-white/50 text-sm mt-1">
              {tab === 'Upcoming' ? 'Book a session to get started!' : 'Complete sessions to see history'}
            </p>
          </div>
        ) : (
          sessions.map(s => (
            <SessionCard
              key={s.id}
              session={s}
              isPast={tab === 'Past'}
              onCancel={id => dispatch({ type: 'CANCEL_BOOKING', id })}
            />
          ))
        )}
      </div>
    </div>
  );
}
