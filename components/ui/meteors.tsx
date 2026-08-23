import { useReducedMotion } from 'framer-motion';

interface MeteorsProps {
  number?: number;
}

export function Meteors({ number = 20 }: MeteorsProps) {
  const reduceMotion = useReducedMotion();
  const meteors = Array.from({ length: number }, (_, index) => ({ id: `meteor-${index}`, index }));

  return (
    <>
      {meteors.map(({ id, index }) => (
        <span
          key={id}
          aria-hidden="true"
          className="meteor"
          style={{
            top: `${-((index * 17) % 50)}%`,
            left: `${(index * 29) % 100}%`,
            animation: reduceMotion ? 'none' : undefined,
            animationDelay: `${0.2 + ((index * 7) % 6) * 0.12}s`,
            animationDuration: `${10 + ((index * 11) % 8)}s`,
          }}
        />
      ))}
    </>
  );
}
