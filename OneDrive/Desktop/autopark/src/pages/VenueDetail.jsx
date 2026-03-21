import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, ChevronLeft, Share2, Heart, Clock, Users, ChevronRight } from 'lucide-react';
import { VENUES, REVIEWS } from '../data/mockData';

export default function VenueDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const venue = VENUES.find(v => v.id === id) || VENUES[0];
  const [liked, setLiked] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);

  return (
    <div className="min-h-screen pb-28" style={{ background: '#0D0D0D' }}>
      {/* Hero Image */}
      <div className="relative h-72 overflow-hidden">
        <motion.img
          key={selectedImg}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          src={venue.images[selectedImg]}
          alt={venue.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,13,31,1) 0%, rgba(6,13,31,0.3) 50%, transparent 100%)' }} />

        {/* Top buttons */}
        <div className="absolute top-12 left-4 right-4 flex justify-between">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)}
            className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10"
            id="venue-back-btn">
            <ChevronLeft size={20} className="text-white" />
          </motion.button>
          <div className="flex gap-2">
            <motion.button whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10">
              <Share2 size={18} className="text-white" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setLiked(!liked)}
              className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10"
              id="venue-like-btn">
              <Heart size={18} fill={liked ? '#FF6B9D' : 'transparent'} style={{ color: liked ? '#FF6B9D' : 'white' }} />
            </motion.button>
          </div>
        </div>

        {/* Image dots */}
        {venue.images.length > 1 && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
            {venue.images.map((_, i) => (
              <button key={i} onClick={() => setSelectedImg(i)}
                className={`h-1.5 rounded-full transition-all ${i === selectedImg ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`} />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-4 -mt-6 space-y-5">
        {/* Title card */}
        <div className="card p-5">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="tag-primary">{venue.sportEmoji} {venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1)}</span>
                {venue.popular && <span className="tag text-xs" style={{ background: 'rgba(255,230,109,0.15)', color: '#FFE66D' }}>🔥 Popular</span>}
              </div>
              <h1 className="font-display font-black text-xl text-white leading-tight">{venue.name}</h1>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display font-black text-xl text-white">₹{venue.price}</div>
              <div className="text-white/50 text-xs">{venue.priceUnit}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} style={{ color: '#00E87A' }} />
              <span className="text-white/60 text-sm">{venue.address}</span>
            </div>
            <span className="text-white/30">•</span>
            <span className="text-white/50 text-sm">{venue.distance}</span>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < Math.floor(venue.rating) ? '#FFE66D' : 'transparent'} style={{ color: '#FFE66D' }} />
              ))}
            </div>
            <span className="text-white font-semibold text-sm">{venue.rating}</span>
            <span className="text-white/40 text-sm">({venue.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h2 className="section-title mb-3">Amenities</h2>
          <div className="scroll-row">
            {venue.amenities.map(a => (
              <span key={a} className="shrink-0 text-xs text-white/70 px-3 py-2 rounded-xl border border-white/8"
                style={{ background: 'rgba(22,36,64,0.8)' }}>
                ✓ {a}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="section-title mb-2">About</h2>
          <p className="text-white/60 text-sm leading-relaxed">{venue.description}</p>
        </div>

        {/* Slots preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Available Slots</h2>
            <span className="text-white/40 text-xs">{venue.slots.filter(s => s.available).length} open</span>
          </div>
          <div className="scroll-row">
            {venue.slots.filter(s => s.available).slice(0, 6).map(slot => (
              <motion.button
                key={slot.time}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/booking/${venue.id}`)}
                className="shrink-0 flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl transition-all"
                style={{ background: 'rgba(200,255,0,0.12)', border: '1px solid rgba(200,255,0,0.35)', color: '#FF9A66' }}
                id={`slot-btn-${slot.time.replace(/[\s:]/g, '-')}`}
              >
                <Clock size={12} />
                {slot.time}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="pb-4">
          <h2 className="section-title mb-3">Reviews</h2>
          <div className="space-y-3">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                    style={{ background: 'rgba(200,255,0,0.2)', color: '#FF9A66' }}>
                    {r.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm font-semibold">{r.user}</div>
                    <div className="flex items-center gap-1">
                      {[...Array(r.rating)].map((_, i) => <Star key={i} size={10} fill="#FFE66D" style={{ color: '#FFE66D' }} />)}
                      <span className="text-white/40 text-xs ml-1">{r.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{r.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* HIGHLIGHTED Book Now CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 py-4 z-40"
        style={{ background: 'linear-gradient(to top, rgba(6,13,31,0.98) 60%, transparent)' }}>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate(`/booking/${venue.id}`)}
          className="btn-book-now w-full text-base relative overflow-hidden"
          id="book-now-btn"
        >
          {/* Shimmer overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)',
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', repeatDelay: 1 }}
          />
          ⚡ Book Now — ₹{venue.price}/{venue.priceUnit.split(' ')[1] || 'hr'}
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}
