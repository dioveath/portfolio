import { motion, useReducedMotion } from 'framer-motion';
import { useColorModeValue } from './color-mode';

export function FloatingPaths({ position }: { position: number }) {
  const reduceMotion = useReducedMotion();
  const color = useColorModeValue('#0f172a', '#ffffff');
  const paths = Array.from({ length: 36 }, (_, index) => ({
    id: index,
    d: `M-${380 - index * 5 * position} -${189 + index * 6}C-${380 - index * 5 * position} -${
      189 + index * 6
    } -${312 - index * 5 * position} ${216 - index * 6} ${152 - index * 5 * position} ${
      343 - index * 6
    }C${616 - index * 5 * position} ${470 - index * 6} ${684 - index * 5 * position} ${
      875 - index * 6
    } ${684 - index * 5 * position} ${875 - index * 6}`,
    width: 0.5 + index * 0.03,
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <svg
        aria-hidden="true"
        style={{ width: '100%', height: '100%', opacity: 0.2, color }}
        viewBox="0 0 696 316"
        fill="none"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={reduceMotion ? false : { pathLength: 0.3, opacity: 0.6 }}
            animate={
              reduceMotion
                ? undefined
                : {
                    pathLength: 1,
                    opacity: [0.3, 0.6, 0.3],
                    pathOffset: [0, 1, 0],
                  }
            }
            transition={{ duration: 20 + (path.id % 10), repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </svg>
    </div>
  );
}
