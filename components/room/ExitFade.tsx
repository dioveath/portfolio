import { motion } from 'framer-motion';

interface ExitFadeProps {
  onComplete: () => void;
}

export function ExitFade({ onComplete }: ExitFadeProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      onAnimationComplete={onComplete}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: '#000',
        pointerEvents: 'all',
      }}
    />
  );
}
