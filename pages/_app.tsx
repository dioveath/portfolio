import type { AppProps } from 'next/app';
import { AchievementNotification } from '../components/Achievements';
import GamepadNavigation from '../components/GamepadNavigation';
import { Provider } from '../components/ui/provider';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider defaultTheme="system" enableSystem>
      <AchievementNotification />
      <GamepadNavigation />
      <Component {...pageProps} />
    </Provider>
  );
}
