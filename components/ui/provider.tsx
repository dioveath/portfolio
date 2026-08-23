'use client';

import { ChakraProvider } from '@chakra-ui/react';
import { MotionConfig } from 'framer-motion';
import { system } from '../../config/theme';
import { ColorModeProvider, type ColorModeProviderProps } from './color-mode';

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <MotionConfig reducedMotion="user">
        <ColorModeProvider {...props} />
      </MotionConfig>
    </ChakraProvider>
  );
}
