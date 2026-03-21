import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Zap } from 'lucide-react';

export default function ActivityCard({ venue, index = 0 }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
      whileTap={{ scale: 0.97 }}
      onClick={() => navigate(`/venue/${venue.id}`)}
      className="card cursor-pointer overflow-hidden"
      id={`venue-card-${venue.id}`}
      style={{ willChange: 'transform' }}
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={venue.image}
          alt={venue.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,13,31,0.85) 0%, transparent 55%)' }} />

        {/* Sport tag */}
        <div className="absolute top-3 left-3">
          <span className="tag-primary text-xs backdrop-blur-sm">
            {venue.sportEmoji} {venue.sport.charAt(0).toUpperCase() + venue.sport.slice(1)}
          </span>
        </div>

        {/* Popular badge */}
        {venue.popular && (
          <div className="absolute top-3 right-3">
            <span className="tag text-xs backdrop-blur-sm" style={{ background: 'rgba(255,230,109,0.18)', color: '#FFE66D' }}>
              🔥 Popular
            </span>
          </div>
        )}

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <span className="text-white font-bold text-sm">₹{venue.price}</span>
          <span className="text-white/60 text-xs ml-1">/{venue.priceUnit.split(' ')[1] || 'hr'}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-white text-base leading-tight mb-1">{venue.name}</h3>

        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <MapPin size={12} className="text-white/50" />
            <span className="text-white/50 text-xs">{venue.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star size={12} fill="#FFE66D" style={{ color: '#FFE66D' }} />
            <span className="text-white/80 text-xs font-semibold">{venue.rating}</span>
            <span className="text-white/40 text-xs">({venue.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={12} style={{ color: '#FF9A66' }} />
            <span className="text-xs" style={{ color: '#FF9A66' }}>{venue.level}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap">
          {venue.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-surface-dark text-white/40 px-2 py-1 rounded-lg border border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
