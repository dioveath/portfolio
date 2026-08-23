import { chakra } from '@chakra-ui/react';

export function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 12 }, (_, index) => {
    const pathIndex = index * 3;

    return {
      id: pathIndex,
      d: `M-${380 - pathIndex * 5 * position} -${189 + pathIndex * 6}C-${380 - pathIndex * 5 * position} -${
        189 + pathIndex * 6
      } -${312 - pathIndex * 5 * position} ${216 - pathIndex * 6} ${152 - pathIndex * 5 * position} ${
        343 - pathIndex * 6
      }C${616 - pathIndex * 5 * position} ${470 - pathIndex * 6} ${684 - pathIndex * 5 * position} ${
        875 - pathIndex * 6
      } ${684 - pathIndex * 5 * position} ${875 - pathIndex * 6}`,
      width: 0.5 + pathIndex * 0.03,
    };
  });

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <chakra.svg
        aria-hidden="true"
        width="100%"
        height="100%"
        opacity={0.2}
        color="fg"
        viewBox="0 0 696 316"
        fill="none"
      >
        {paths.map((path) => (
          <path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
          />
        ))}
      </chakra.svg>
    </div>
  );
}
