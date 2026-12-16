import { ACHIEVEMENT_UNLOCK_EVENT } from './config/achievements';

const posthogProjectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

if (posthogProjectToken) {
  const initializedPosthog = import('posthog-js').then(({ default: posthog }) => {
    posthog.init(posthogProjectToken, {
      api_host: '/ingest',
      ui_host: 'https://us.posthog.com',
      defaults: '2026-08-30',
      persistence: 'memory',
      capture_heatmaps: true,
      disable_compression: true,
    });
    return posthog;
  });

  window.addEventListener(ACHIEVEMENT_UNLOCK_EVENT, (event) => {
    void initializedPosthog.then((posthog) => posthog.capture('achievement_unlocked', { achievement: event.detail }));
  });
}
