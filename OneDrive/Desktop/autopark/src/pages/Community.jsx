import { useState } from 'react';
import { motion } from 'framer-motion';
import { COMMUNITY_PLAYERS, COMMUNITY_EVENTS } from '../data/mockData';
import PlayerCard from '../components/PlayerCard';
import { Users, Calendar, Plus, MapPin, Clock, Search, MessageCircle, Trophy } from 'lucide-react';

const TABS = ['Players', 'Groups', 'Tournaments'];

export default function Community() {
  const [tab, setTab] = useState('Players');
  const [searchQ, setSearchQ] = useState('');

  const filteredPlayers = COMMUNITY_PLAYERS.filter(p =>
    !searchQ || p.name.toLowerCase().includes(searchQ.toLowerCase()) || p.sport.toLowerCase().includes(searchQ.toLowerCase())
  );

  return (
    <div className="page-container pb-24">
      {/* Header */}
      <div className="px-4 pt-12 pb-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="font-display font-black text-2xl text-white">Community</h1>
            <p className="text-white/50 text-sm mt-0.5">📍 Within 5km of Gurgaon</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 bg-gradient-primary text-white text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-glow"
            id="create-event-btn"
          >
            <Plus size={16} /> Create
          </motion.button>
        </div>

        {/* Search */}
        <div className="relative mt-3">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            id="community-search"
            type="text"
            placeholder="Search players or sports..."
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Tabs */}
        <div className="flex bg-surface-card rounded-2xl p-1 mt-3">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              style={{
                background: tab === t ? 'linear-gradient(135deg, #6C3BF5, #FF4D8B)' : 'transparent',
                color: tab === t ? 'white' : 'rgba(255,255,255,0.4)',
              }}
              id={`community-tab-${t}`}
            >
              {t === 'Players' ? <Users size={16} /> : t === 'Groups' ? <MessageCircle size={16} /> : <Trophy size={16} />}
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-3">
        {tab === 'Players' && (
          <>
            {/* Find players callout */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl p-4"
              style={{ background: 'linear-gradient(135deg, rgba(108,59,245,0.2), rgba(255,77,139,0.1))', border: '1px solid rgba(108,59,245,0.2)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center text-xl">🎯</div>
                <div>
                  <p className="text-white font-semibold text-sm">Find Players at Your Level</p>
                  <p className="text-white/50 text-xs">Match with Intermediate players nearby</p>
                </div>
              </div>
            </motion.div>

            {filteredPlayers.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">👥</div>
                <p className="text-white font-semibold">No players found</p>
              </div>
            ) : (
              filteredPlayers.map((player, i) => (
                <PlayerCard key={player.id} player={player} index={i} />
              ))
            )}
          </>
        )}

        {tab === 'Groups' && (
          <div className="space-y-3">
            {[
              { id: 'g1', name: 'Gurgaon Smashers', sport: 'Badminton', members: 124, lastMessage: 'Anyone up for a game tonight at Arena?', time: '10m ago', unread: 3 },
              { id: 'g2', name: 'Weekend Warriors', sport: 'Tennis', members: 56, lastMessage: 'Court booked for Sunday morning!', time: '1h ago', unread: 0 },
              { id: 'g3', name: 'Aqua Club', sport: 'Swimming', members: 89, lastMessage: 'Pool maintenance scheduled for tomorrow.', time: '3h ago', unread: 0 },
            ].map((group, i) => (
              <motion.div key={group.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-4 flex items-center gap-4 cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-surface-dark border-2 border-primary/30 flex items-center justify-center text-2xl shadow-glow">
                  {group.sport === 'Badminton' ? '🏸' : group.sport === 'Tennis' ? '🎾' : '🏊'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-white font-bold truncate">{group.name}</h3>
                    <span className="text-white/40 text-xs whitespace-nowrap">{group.time}</span>
                  </div>
                  <p className="text-white/60 text-sm truncate">{group.lastMessage}</p>
                  <p className="text-accent-pink text-xs font-semibold mt-1">{group.members} members</p>
                </div>
                {group.unread > 0 && (
                  <div className="w-6 h-6 rounded-full bg-accent-teal text-surface-dark flex items-center justify-center text-xs font-bold shadow-[0_0_12px_rgba(78,205,196,0.5)]">
                    {group.unread}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {tab === 'Tournaments' && (
          <>
            {COMMUNITY_EVENTS.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card p-5"
                id={`event-card-${event.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-surface-dark flex items-center justify-center text-2xl">
                      {event.sportEmoji}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm leading-tight">{event.title}</h3>
                      <p className="text-white/50 text-xs mt-0.5">By {event.organizer}</p>
                    </div>
                  </div>
                  <span className="tag-primary text-xs">
                    {event.skillLevel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-white/40" />
                    <span className="text-white/60 text-xs">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-white/40" />
                    <span className="text-white/60 text-xs">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <MapPin size={12} className="text-white/40" />
                    <span className="text-white/60 text-xs">{event.venue}</span>
                  </div>
                </div>

                {/* Players joined */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[...Array(Math.min(event.players, 4))].map((_, j) => (
                        <div key={j} className="w-7 h-7 rounded-full bg-gradient-primary border-2 border-surface-dark flex items-center justify-center text-xs text-white font-bold">
                          {j + 1}
                        </div>
                      ))}
                    </div>
                    <span className="text-white/60 text-xs">{event.players}/{event.maxPlayers} joined</span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="btn-primary text-xs py-2.5 px-4"
                    id={`join-event-btn-${event.id}`}
                  >
                    Join Event
                  </motion.button>
                </div>

                {/* Capacity bar */}
                <div className="mt-3 xp-bar-track h-1.5">
                  <div
                    className="h-full rounded-full bg-accent-green"
                    style={{ width: `${(event.players / event.maxPlayers) * 100}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
