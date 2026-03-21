import { motion } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 1.8, duration: 0.4 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      <motion.div
        initial={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
        animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.5, ease: 'easeOut', type: 'spring', stiffness: 200, damping: 15 }}
        className="relative flex flex-col items-center justify-center w-full"
      >
        <h1 className="font-display text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-green via-primary to-accent-pink tracking-tighter uppercase italic" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
          SportsPulse
        </h1>
        <motion.div 
          className="absolute inset-0 bg-white mix-blend-overlay pointer-events-none"
          initial={{ opacity: 0, x: '-100%' }}
          animate={{ opacity: [0, 0.8, 0], x: ['-100%', '100%'] }}
          transition={{ delay: 0.4, duration: 0.6, ease: 'linear' }}
        />
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.3 }}
          className="text-white/60 text-[10px] tracking-[0.3em] font-bold mt-2 uppercase"
        >
          Unleash the athlete
        </motion.p>
      </motion.div>

      {/* Loading bar sweep */}
      <motion.div
        className="absolute bottom-1/4 w-48 h-1 bg-surface-card rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-accent-green via-primary to-accent-pink shadow-[0_0_15px_rgba(200,255,0,0.8)]"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
}
