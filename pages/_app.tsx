import { ChakraProvider } from '@chakra-ui/react';
import { AppProps } from 'next/app';
import Fonts from '../config/fonts';
import theme from '../config/theme';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider theme={theme}>
      <Fonts />
      <Component {...pageProps} />
    </ChakraProvider>
  );
}
