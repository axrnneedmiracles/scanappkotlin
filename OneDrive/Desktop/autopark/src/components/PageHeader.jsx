import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageHeader({ title, subtitle, onBack, rightElement, showBack = true }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 px-4 pt-12 pb-4">
      {showBack && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack || (() => navigate(-1))}
          className="w-10 h-10 rounded-2xl bg-surface-card flex items-center justify-center shrink-0"
          id="page-back-btn"
        >
          <ArrowLeft size={20} className="text-white" />
        </motion.button>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="font-display font-bold text-white text-xl leading-tight truncate">{title}</h1>
        {subtitle && <p className="text-white/50 text-sm mt-0.5 truncate">{subtitle}</p>}
      </div>
      {rightElement && <div className="shrink-0">{rightElement}</div>}
    </div>
  );
}
