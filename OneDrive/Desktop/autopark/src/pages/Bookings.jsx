import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, X, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusConfig = {
  confirmed: { bg: 'rgba(34,216,154,0.15)', color: '#22D89A', label: '✓ Confirmed' },
  pending: { bg: 'rgba(255,215,0,0.15)', color: '#FFD700', label: '⏳ Pending' },
  cancelled: { bg: 'rgba(255,77,139,0.15)', color: '#FF4D8B', label: '✗ Cancelled' },
};

export default function Bookings() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const allBookings = [
    ...state.bookings.map(b => ({ ...b, past: false })),
    ...state.pastBookings.map(b => ({ ...b, past: true, status: 'confirmed' })),
  ];

  return (
    <div className="page-container pb-24">
      <div className="px-4 pt-12 pb-6">
        <h1 className="font-display font-black text-2xl text-white">Bookings</h1>
        <p className="text-white/50 text-sm mt-1">{allBookings.length} total bookings</p>
      </div>

      {allBookings.length === 0 ? (
        <div className="text-center py-20 px-8">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-white font-bold text-lg">No bookings yet</h3>
          <p className="text-white/50 text-sm mt-2">Explore venues and book your first session!</p>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/discover')}
            className="btn-primary mt-6 mx-auto"
            id="go-discover-btn"
          >
            Explore Venues
          </motion.button>
        </div>
      ) : (
        <div className="px-4 space-y-3">
          {allBookings.map((booking, i) => {
            const st = statusConfig[booking.status] || statusConfig.confirmed;
            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card p-4"
                id={`booking-card-${booking.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-surface-dark flex items-center justify-center text-xl">
                      {booking.sportEmoji}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm leading-tight">{booking.venueName}</h3>
                      <p className="text-white/50 text-xs">{booking.sport}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 rounded-lg shrink-0"
                    style={{ background: st.bg, color: st.color }}>
                    {st.label}
                  </span>
                </div>

                <div className="flex gap-4 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-white/40" />
                    <span className="text-white/60 text-xs">{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-white/40" />
                    <span className="text-white/60 text-xs">{booking.time}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="text-white font-bold">₹{booking.price}</span>
                  <div className="flex gap-2">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => navigate(`/booking/${booking.venueId}`)}
                      className="btn-secondary text-xs py-2 px-3"
                      id={`rebook-quick-${booking.id}`}
                    >
                      <RotateCcw size={12} />
                      Rebook
                    </motion.button>
                    {!booking.past && (
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => dispatch({ type: 'CANCEL_BOOKING', id: booking.id })}
                        className="w-9 h-9 rounded-xl bg-accent-pink/10 flex items-center justify-center"
                        id={`cancel-quick-${booking.id}`}
                      >
                        <X size={14} className="text-accent-pink" />
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
