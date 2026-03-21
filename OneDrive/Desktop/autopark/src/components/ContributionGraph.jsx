import { motion } from 'framer-motion';

export default function ContributionGraph() {
  const days = Array.from({ length: 84 }).map((_, i) => {
    return Math.random() < 0.3 ? 0 : Math.floor(Math.random() * 4) + 1;
  });

  const getColor = (intensity) => {
    switch(intensity) {
      case 1: return 'rgba(0, 232, 122, 0.3)';
      case 2: return 'rgba(0, 232, 122, 0.6)';
      case 3: return 'rgba(0, 232, 122, 0.85)';
      case 4: return '#00E87A';
      default: return 'rgba(255, 255, 255, 0.05)';
    }
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-white text-base">Activity Heatmap</h2>
        <span className="text-white/40 text-xs text-right">Last 12 weeks</span>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-2 scroll-row" style={{ scrollbarWidth: 'none' }}>
        {Array.from({ length: 12 }).map((_, col) => (
          <div key={col} className="flex flex-col gap-1.5 shrink-0">
            {Array.from({ length: 7 }).map((_, row) => {
              const idx = col * 7 + row;
              const intensity = days[idx];
              return (
                <motion.div
                  key={row}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.005 }}
                  className="w-3 h-3 rounded-sm"
                  style={{
                    background: getColor(intensity),
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-2 text-[10px] text-white/40 font-semibold uppercase tracking-wider">
        <span>Less</span>
        <div className="w-2.5 h-2.5 rounded-[2px]" style={{ background: 'rgba(255,255,255,0.05)' }} />
        <div className="w-2.5 h-2.5 rounded-[2px]" style={{ background: 'rgba(0,232,122,0.3)' }} />
        <div className="w-2.5 h-2.5 rounded-[2px]" style={{ background: '#00E87A' }} />
        <span>More</span>
      </div>
    </div>
  );
}
