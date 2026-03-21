import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { VENUES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { ChevronLeft, Check, Calendar, Clock, Zap, ExternalLink, MapPin, Users } from 'lucide-react';

const DATES = [
  { label: 'Today', sub: 'Mar 21', val: 'mar21', iso: '2026-03-21' },
  { label: 'Tomorrow', sub: 'Mar 22', val: 'mar22', iso: '2026-03-22' },
  { label: 'Sat', sub: 'Mar 23', val: 'mar23', iso: '2026-03-23' },
  { label: 'Sun', sub: 'Mar 24', val: 'mar24', iso: '2026-03-24' },
  { label: 'Mon', sub: 'Mar 25', val: 'mar25', iso: '2026-03-25' },
];

// --- Helper: Build Google Calendar & ICS links ---
function buildCalendarLinks({ venueName, sport, date, time, price }) {
  const [h, mPart] = time.split(':');
  const [min, ampm] = mPart.split(' ');
  let hour = parseInt(h);
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;

  const startDt = `${date.replace(/-/g, '')}T${String(hour).padStart(2, '0')}${min}00`;
  const endHour = (hour + 1) % 24;
  const endDt = `${date.replace(/-/g, '')}T${String(endHour).padStart(2, '0')}${min}00`;

  const title = encodeURIComponent(`${sport} @ ${venueName}`);
  const details = encodeURIComponent(`Booked via SportsPulse. Amount: ₹${price}`);

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDt}/${endDt}&details=${details}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${startDt}`,
    `DTEND:${endDt}`,
    `SUMMARY:${sport} @ ${venueName}`,
    `DESCRIPTION:Booked via SportsPulse. Amount: ₹${price}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\n');

  return { gcalUrl, icsContent };
}

function downloadICS(icsContent, filename) {
  const blob = new Blob([icsContent], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const venue = VENUES.find(v => v.id === id) || VENUES[0];

  const [selectedDate, setSelectedDate] = useState('mar22');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [step, setStep] = useState('select');

  function handleConfirm() { setStep('confirm'); }

  function handleBook() {
    const bookingId = `b-${Math.random().toString(36).substring(2, 11)}`;
    const booking = {
      id: bookingId,
      venueId: venue.id,
      venueName: venue.name,
      sport: venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1),
      sportEmoji: venue.sportEmoji,
      date: DATES.find(d => d.val === selectedDate)?.sub || 'Mar 22',
      time: selectedSlot,
      duration: '1 hour',
      price: venue.price,
      status: 'confirmed',
      players: 1,
      maxPlayers: 4,
    };
    dispatch({ type: 'ADD_BOOKING', booking });
    setStep('success');
  }

  const dateInfo = DATES.find(d => d.val === selectedDate) || DATES[1];

  if (step === 'success') {
    const { gcalUrl, icsContent } = buildCalendarLinks({
      venueName: venue.name,
      sport: venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1),
      date: dateInfo.iso,
      time: selectedSlot || '9:00 AM',
      price: venue.price,
    });

    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background: '#0D0D0D' }}>
        <div className="orb w-64 h-64 opacity-20" style={{ background: '#C8FF00', top: '-5rem', right: '-5rem' }} />
        <div className="orb w-48 h-48 opacity-10" style={{ background: '#4ECDC4', bottom: '5rem', left: '-3rem' }} />

        <div className="relative z-10 space-y-5 w-full">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center shadow-glow-green"
            style={{ background: 'linear-gradient(135deg, #00E87A, #4ECDC4)' }}
          >
            <Check size={44} className="text-white" strokeWidth={3} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h1 className="font-display font-black text-3xl text-white mb-1">Booking Confirmed!</h1>
            <p className="text-white/50">Your session is locked in 🔒</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card-glass p-5 text-left space-y-3 w-full"
          >
            <div className="text-center mb-3">
              <span className="text-4xl">{venue.sportEmoji}</span>
              <h2 className="font-display font-bold text-white text-lg mt-2">{venue.name}</h2>
            </div>
            {[
              { label: 'Date', value: dateInfo.sub },
              { label: 'Time', value: selectedSlot },
              { label: 'Duration', value: '1 hour' },
              { label: 'Amount Paid', value: `₹${venue.price}`, highlight: true },
            ].map(row => (
              <div key={row.label} className="flex justify-between items-center py-0.5 border-b border-white/5 last:border-0">
                <span className="text-white/50 text-sm">{row.label}</span>
                <span className={`text-sm font-bold ${row.highlight ? '' : 'text-white'}`}
                  style={row.highlight ? { color: '#00E87A' } : {}}>
                  {row.value}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-2 justify-center pt-2 border-t border-white/5">
              <Zap size={14} style={{ color: '#FFE66D' }} fill="#FFE66D" />
              <span className="font-semibold text-sm" style={{ color: '#FFE66D' }}>+150 XP earned!</span>
            </div>
          </motion.div>

          {/* ✅ ADD TO CALENDAR options */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="w-full space-y-2"
          >
            <p className="text-white/40 text-xs uppercase tracking-wider font-semibold mb-2">Add to Calendar</p>
            <motion.a
              href={gcalUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.96 }}
              className="btn-calendar flex items-center justify-center gap-2"
              id="add-google-calendar-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" fill="#4285F4" />
                <rect x="8" y="2" width="2" height="4" rx="1" fill="#4285F4" />
                <rect x="14" y="2" width="2" height="4" rx="1" fill="#4285F4" />
                <rect x="3" y="9" width="18" height="2" fill="white" fillOpacity="0.5" />
                <text x="12" y="18" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
                  {new Date(dateInfo.iso).getDate()}
                </text>
              </svg>
              Open in Google Calendar
              <ExternalLink size={14} />
            </motion.a>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => downloadICS(icsContent, `sportspulse-${venue.sport}.ics`)}
              className="btn-calendar"
              id="download-ics-btn"
            >
              <Calendar size={15} />
              Download .ics (Apple / Outlook)
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col gap-3 pt-4 w-full"
          >
            <div className="grid grid-cols-2 gap-3 mb-2">
              <button className="btn-secondary flex flex-col items-center justify-center gap-1.5 py-4 bg-surface-dark border-white/10 hover:bg-white/5" onClick={() => alert('Opening maps...')}>
                <MapPin size={20} style={{ color: '#00E87A' }} />
                <span className="text-white text-xs">Locate on Map</span>
              </button>
              <button className="btn-secondary flex flex-col items-center justify-center gap-1.5 py-4 bg-surface-dark border-white/10 hover:bg-white/5" onClick={() => navigate('/community')}>
                <Users size={20} style={{ color: '#4ECDC4' }} />
                <span className="text-white text-xs">Join Group</span>
              </button>
            </div>

            <button className="btn-primary w-full" onClick={() => navigate('/activities')} id="view-bookings-btn">
              View My Activities
            </button>
            <button className="btn-ghost w-full" onClick={() => navigate('/discover')}>
              Back to Discover
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28" style={{ background: '#0D0D0D' }}>
      {/* Header */}
      <div className="px-4 pt-12 pb-4 flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => step === 'confirm' ? setStep('select') : navigate(-1)}
          className="w-10 h-10 rounded-2xl bg-surface-card flex items-center justify-center"
          id="booking-back-btn">
          <ChevronLeft size={20} className="text-white" />
        </motion.button>
        <div>
          <h1 className="font-display font-bold text-white text-xl">Book Session</h1>
          <p className="text-white/50 text-xs">{venue.name}</p>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {/* Venue summary */}
        <div className="card p-4 flex items-center gap-4">
          <img src={venue.image} alt={venue.name} className="w-16 h-16 rounded-2xl object-cover" />
          <div className="flex-1">
            <div className="tag-primary mb-1 w-fit">{venue.sportEmoji} {venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1)}</div>
            <h3 className="text-white font-bold text-sm leading-tight">{venue.name}</h3>
            <p className="text-white/50 text-xs mt-0.5">{venue.address}</p>
          </div>
          <div className="text-right">
            <div className="text-white font-black text-lg">₹{venue.price}</div>
            <div className="text-white/50 text-xs">per hr</div>
          </div>
        </div>

        {step === 'select' && (
          <>
            {/* Date picker */}
            <div>
              <h2 className="section-title mb-3 flex items-center gap-2">
                <Calendar size={18} style={{ color: '#FF9A66' }} /> Select Date
              </h2>
              <div className="scroll-row">
                {DATES.map(d => (
                  <button
                    key={d.val}
                    onClick={() => setSelectedDate(d.val)}
                    className="shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border-2 transition-all"
                    style={{
                      borderColor: selectedDate === d.val ? '#C8FF00' : 'rgba(255,255,255,0.08)',
                      background: selectedDate === d.val ? 'rgba(200,255,0,0.15)' : 'rgba(22,36,64,0.6)',
                    }}
                    id={`date-btn-${d.val}`}
                  >
                    <span className="text-white/60 text-xs">{d.label}</span>
                    <span className="font-bold text-sm" style={{ color: selectedDate === d.val ? '#FF9A66' : 'white' }}>
                      {d.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slot picker */}
            <div>
              <h2 className="section-title mb-3 flex items-center gap-2">
                <Clock size={18} style={{ color: '#FF9A66' }} /> Select Time Slot
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {venue.slots.map(slot => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.available ? slot.time : selectedSlot)}
                    className="py-3 px-2 rounded-2xl text-xs font-semibold transition-all border-2 text-center"
                    style={{
                      borderColor: selectedSlot === slot.time ? '#C8FF00' : slot.available ? 'rgba(255,255,255,0.08)' : 'transparent',
                      background: selectedSlot === slot.time ? 'rgba(200,255,0,0.2)' : slot.available ? 'rgba(22,36,64,0.8)' : 'rgba(6,13,31,0.4)',
                      color: selectedSlot === slot.time ? '#FF9A66' : slot.available ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)',
                      cursor: slot.available ? 'pointer' : 'not-allowed',
                    }}
                    id={`timeslot-${slot.time.replace(/[: ]/g, '-')}`}
                  >
                    {slot.available ? slot.time : <span className="line-through">{slot.time}</span>}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 'confirm' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <h2 className="section-title">Confirm Booking</h2>
            <div className="card p-5 space-y-3">
              {[
                { label: 'Date', value: dateInfo.sub },
                { label: 'Time', value: selectedSlot },
                { label: 'Duration', value: '1 hour' },
                { label: 'Sport', value: `${venue.sportEmoji} ${venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1)}` },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0">
                  <span className="text-white/50 text-sm">{row.label}</span>
                  <span className="text-white font-semibold text-sm">{row.value}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2">
                <span className="text-white font-bold">Total</span>
                <span className="font-display font-black text-2xl text-white">₹{venue.price}</span>
              </div>
            </div>
            <div className="card-glass p-4 flex items-center gap-3">
              <Zap size={18} fill="#FFE66D" style={{ color: '#FFE66D' }} />
              <div>
                <p className="text-white text-sm font-semibold">You'll earn +150 XP</p>
                <p className="text-white/50 text-xs">For completing this booking</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 py-4 z-40"
        style={{ background: 'linear-gradient(to top, rgba(6,13,31,0.98) 70%, transparent)' }}>
        {step === 'select' ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={!selectedSlot}
            onClick={handleConfirm}
            className="btn-primary w-full disabled:opacity-40"
            id="continue-booking-btn"
          >
            Continue — {selectedSlot || 'Select a slot'}
          </motion.button>
        ) : (
          <div className="flex gap-3">
            <button onClick={() => setStep('select')} className="btn-secondary flex-1">Edit</button>
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleBook} className="btn-primary flex-1" id="confirm-booking-btn">
              Confirm & Pay
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
