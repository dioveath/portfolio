import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import { Bricolage_Grotesque, Figtree, Outfit } from 'next/font/google';

const figtree = Figtree({ subsets: ['latin'] });
const outfit = Outfit({ subsets: ['latin'] });
const bricolageGrotesque = Bricolage_Grotesque({ subsets: ['latin'] });
const fontFamily = `${bricolageGrotesque.style.fontFamily}, ${outfit.style.fontFamily}, ${figtree.style.fontFamily}, sans-serif`;

const squareRadii = {
  none: { value: '0' },
  '2xs': { value: '0' },
  xs: { value: '0' },
  sm: { value: '0' },
  md: { value: '0' },
  lg: { value: '0' },
  xl: { value: '0' },
  '2xl': { value: '0' },
  '3xl': { value: '0' },
  '4xl': { value: '0' },
  full: { value: '0' },
};

const config = defineConfig({
  globalCss: {
    'html, body': {
      background: { base: 'gray.50', _dark: '#111111' },
      color: { base: 'black', _dark: 'white' },
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: fontFamily },
        body: { value: fontFamily },
      },
      radii: squareRadii,
    },
  },
});

export const system = createSystem(defaultConfig, config);
