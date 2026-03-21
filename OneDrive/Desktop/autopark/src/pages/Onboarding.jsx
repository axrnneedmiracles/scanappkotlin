import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SPORTS, SKILL_LEVELS } from '../data/mockData';
import { ChevronRight, MapPin, Zap } from 'lucide-react';

const STEPS = ['Welcome', 'Sports', 'Level', 'Location'];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const canContinue = step === 0
    || (step === 1 && state.selectedSports.length > 0)
    || (step === 2 && state.skillLevel !== '')
    || step === 3;

  function nextStep() {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else finish();
  }

  function finish() {
    dispatch({ type: 'COMPLETE_ONBOARDING', selectedSports: state.selectedSports, skillLevel: state.skillLevel });
    navigate('/discover');
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-surface-dark">
      {/* Background orbs */}
      <div className="orb w-64 h-64 bg-primary/20 -top-16 -right-16" />
      <div className="orb w-48 h-48 bg-accent-pink/10 bottom-24 -left-12" />

      {/* Progress dots */}
      <div className="flex justify-center gap-2 pt-14 pb-4 relative z-10">
        {STEPS.map((_, i) => (
          <motion.div
            key={i}
            animate={{ width: i === step ? 24 : 8, opacity: i <= step ? 1 : 0.3 }}
            className="h-2 rounded-full bg-primary"
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 px-6 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex flex-col items-center text-center pt-8 gap-6"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-8xl"
              >
                🏆
              </motion.div>
              <div>
                <h1 className="font-display text-4xl font-black text-white mb-3">
                  Welcome to <br />
                  <span className="text-gradient">SportsPulse</span>
                </h1>
                <p className="text-white/60 text-base leading-relaxed">
                  Discover, book & dominate sports near you. Level up your fitness game with XP, streaks & achievements.
                </p>
              </div>
              <div className="flex flex-col gap-3 w-full mt-4">
                {['🎯 Find nearby venues & events', '📅 Book sessions in seconds', '🏅 Earn XP & unlock achievements'].map(item => (
                  <div key={item} className="flex items-center gap-3 bg-surface-card rounded-2xl p-4">
                    <span className="text-xl">{item.split(' ')[0]}</span>
                    <span className="text-white/80 text-sm font-medium">{item.slice(3)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="sports"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex flex-col gap-6 pt-4"
            >
              <div>
                <h2 className="font-display font-black text-3xl text-white">Pick your sports</h2>
                <p className="text-white/50 mt-1">Select all that interest you</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SPORTS.map(sport => {
                  const selected = state.selectedSports.includes(sport.id);
                  return (
                    <motion.button
                      key={sport.id}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => dispatch({ type: 'TOGGLE_SPORT_SELECTION', sport: sport.id })}
                      className="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200"
                      style={{
                        borderColor: selected ? sport.color : 'rgba(255,255,255,0.08)',
                        background: selected ? `${sport.color}18` : 'rgba(36,28,61,0.6)',
                      }}
                      id={`sport-btn-${sport.id}`}
                    >
                      <span className="text-3xl">{sport.emoji}</span>
                      <span className="text-xs font-semibold text-white">{sport.label}</span>
                    </motion.button>
                  );
                })}
              </div>
              <p className="text-white/40 text-xs text-center">{state.selectedSports.length} selected</p>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="level"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex flex-col gap-6 pt-4"
            >
              <div>
                <h2 className="font-display font-black text-3xl text-white">Your skill level</h2>
                <p className="text-white/50 mt-1">We'll match you with the right sessions</p>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  { level: 'Beginner', desc: 'Just starting out, learning the basics', icon: '🌱' },
                  { level: 'Intermediate', desc: 'Comfortable with fundamentals', icon: '⚡' },
                  { level: 'Advanced', desc: 'Experienced, playing competitively', icon: '🔥' },
                  { level: 'Pro', desc: 'Elite level, tournament experience', icon: '🏆' },
                ].map(({ level, desc, icon }) => {
                  const selected = state.skillLevel === level;
                  return (
                    <motion.button
                      key={level}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => dispatch({ type: 'SET_SKILL_LEVEL', level })}
                      className="flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200"
                      style={{
                        borderColor: selected ? '#6C3BF5' : 'rgba(255,255,255,0.08)',
                        background: selected ? 'rgba(108,59,245,0.15)' : 'rgba(36,28,61,0.6)',
                      }}
                      id={`level-btn-${level}`}
                    >
                      <span className="text-3xl">{icon}</span>
                      <div>
                        <div className="text-white font-bold">{level}</div>
                        <div className="text-white/50 text-xs">{desc}</div>
                      </div>
                      {selected && <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center"><span className="text-white text-xs">✓</span></div>}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="location"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex flex-col items-center gap-8 pt-8 text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <div className="w-28 h-28 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow mx-auto">
                  <MapPin size={52} className="text-white" />
                </div>
              </motion.div>
              <div>
                <h2 className="font-display font-black text-3xl text-white">Your location</h2>
                <p className="text-white/50 mt-2 text-sm leading-relaxed">
                  Allow location access to discover sports venues and activities near you
                </p>
              </div>
              <div className="card-glass p-4 w-full flex items-center gap-3">
                <MapPin size={18} className="text-accent-green" />
                <span className="text-white font-medium text-sm">Gurgaon, Haryana</span>
                <span className="ml-auto text-accent-green text-xs font-semibold">Detected</span>
              </div>
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center gap-3 text-left">
                  <Zap size={16} className="text-accent-yellow shrink-0" />
                  <span className="text-white/60 text-sm">20+ venues within 5km of you</span>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <Zap size={16} className="text-accent-yellow shrink-0" />
                  <span className="text-white/60 text-sm">Real-time slot availability</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA Button */}
      <div className="px-6 pb-10 pt-4 relative z-10">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={nextStep}
          disabled={!canContinue}
          className="btn-primary w-full disabled:opacity-40"
          id="onboarding-next-btn"
        >
          {step === STEPS.length - 1 ? "🚀 Let's Play!" : 'Continue'}
          <ChevronRight size={20} />
        </motion.button>
        {step > 0 && step < 2 && (
          <button onClick={nextStep} className="btn-ghost w-full mt-2 text-center block">
            Skip for now
          </button>
        )}
      </div>
    </div>
  );
}
