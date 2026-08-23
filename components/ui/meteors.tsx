import { usePrefersReducedMotion } from '@chakra-ui/react';
import { cn } from '../../lib/utils';

interface MeteorsProps {
  number?: number;
  className?: string;
}

export function Meteors({ number = 20, className }: MeteorsProps) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <>
      {Array.from({ length: number }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={cn(
            'absolute left-1/2 top-1/2 h-0.5 w-0.5 rotate-[215deg] rounded-[9999px] bg-slate-500 shadow-[0_0_0_1px_#ffffff10]',
            !reduceMotion && 'animate-meteor',
            "before:absolute before:top-1/2 before:h-[1px] before:w-[50px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-[#64748b] before:to-transparent before:content-['']",
            className,
          )}
          style={{
            top: `${-((index * 17) % 50)}%`,
            left: `${(index * 29) % 100}%`,
            animationDelay: `${0.2 + ((index * 7) % 6) * 0.12}s`,
            animationDuration: `${10 + ((index * 11) % 8)}s`,
          }}
        />
      ))}
    </>
  );
}
