'use client';

import { ClientOnly, IconButton, type IconButtonProps, Skeleton } from '@chakra-ui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider, type ThemeProviderProps, useTheme } from 'next-themes';
import { forwardRef } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';

export type ColorModeProviderProps = ThemeProviderProps;

type ColorMode = 'light' | 'dark';

interface UseColorModeReturn {
  colorMode: ColorMode;
  setColorMode: (colorMode: ColorMode) => void;
  toggleColorMode: () => void;
}

export function ColorModeProvider(props: ColorModeProviderProps) {
  return <ThemeProvider attribute="class" disableTransitionOnChange {...props} />;
}

export function useColorMode(): UseColorModeReturn {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme();
  const colorMode = (forcedTheme || resolvedTheme || 'light') as ColorMode;

  return {
    colorMode,
    setColorMode: setTheme,
    toggleColorMode: () => setTheme(colorMode === 'dark' ? 'light' : 'dark'),
  };
}

function ColorModeIcon() {
  const { colorMode } = useColorMode();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={colorMode}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
        style={{ display: 'inline-flex' }}
      >
        {colorMode === 'dark' ? <LuSun /> : <LuMoon />}
      </motion.span>
    </AnimatePresence>
  );
}

type ColorModeButtonProps = Omit<IconButtonProps, 'aria-label'>;

export const ColorModeButton = forwardRef<HTMLButtonElement, ColorModeButtonProps>(
  function ColorModeButton(props, ref) {
    const { toggleColorMode } = useColorMode();

    return (
      <ClientOnly fallback={<Skeleton boxSize="9" />}>
        <IconButton
          onClick={toggleColorMode}
          variant="plain"
          aria-label="Toggle color mode"
          size="sm"
          ref={ref}
          _hover={{ background: 'transparent' }}
          _active={{ background: 'transparent' }}
          {...props}
        >
          <ColorModeIcon />
        </IconButton>
      </ClientOnly>
    );
  },
);
