import { Button } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCallback, useEffect } from 'react';
import { AudioManagerProvider } from '@/components/context/AudioManagerContext';
import { CursorWithAudioPrompt } from '@/components/room/CursorWithAudioPrompt';
import { ExitFade } from '@/components/room/ExitFade';
import { useRoomNavigation } from '@/components/room/useRoomNavigation';

const RoomScene = dynamic(() => import('@/components/room/RoomScene'), { ssr: false });

export default function Room() {
  const router = useRouter();
  const {
    currentView,
    currentHotspotId,
    isTransitioning,
    canReturn,
    isFading,
    selectHotspot,
    returnToOverview,
    completeCameraTransition,
  } = useRoomNavigation();

  useEffect(() => {
    void router.prefetch('/');
  }, [router]);

  useEffect(() => {
    if (!canReturn) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      returnToOverview();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canReturn, returnToOverview]);

  const handleExitFadeComplete = useCallback(() => {
    void router.replace('/');
  }, [router]);

  return (
    <>
      <Head>
        <title>Saroj Rai | Interactive Room</title>
        <meta name="description" content="Explore Saroj Rai's interactive 3D portfolio room." />
      </Head>
      <div style={{ width: '100vw', height: '100vh' }}>
        <AudioManagerProvider>
          {canReturn && (
            <Button
              onClick={returnToOverview}
              aria-keyshortcuts="Escape"
              position="absolute"
              top="2rem"
              left="2rem"
              zIndex={1000}
            >
              Go back (Esc)
            </Button>
          )}

          <CursorWithAudioPrompt />
          <RoomScene
            currentView={currentView}
            currentHotspotId={currentHotspotId}
            isTransitioning={isTransitioning}
            handleHotspotClick={selectHotspot}
            handleTransitionComplete={completeCameraTransition}
          />
          {isFading && <ExitFade onComplete={handleExitFadeComplete} />}
        </AudioManagerProvider>
      </div>
    </>
  );
}
