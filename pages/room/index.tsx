import { Button } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useState } from 'react';
import { AudioManagerProvider } from '@/components/context/AudioManagerContext';
import { CursorWithAudioPrompt } from '@/components/room/CursorWithAudioPrompt';
import { type CameraPosition, DEFAULT_ROOM_POSITION, HOTSPOTS } from '../../components/room/types';

const RoomScene = dynamic(() => import('@/components/room/RoomScene'), { ssr: false });

export default function Room() {
  const [currentView, setCurrentView] = useState<CameraPosition>(DEFAULT_ROOM_POSITION);
  const [currentHotspotId, setCurrentHotspotId] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleHotspotClick = (id: string) => {
    if (isTransitioning) return;

    const hotspot = HOTSPOTS.find((h) => h.id === id);
    if (hotspot) {
      setIsTransitioning(true);
      setCurrentView(hotspot.cameraPosition);
      setCurrentHotspotId(id);
    }
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
  };

  const handleExitClick = () => {
    setIsTransitioning(true);
    setCurrentView(DEFAULT_ROOM_POSITION);
    setCurrentHotspotId(null);
  };

  return (
    <>
      <Head>
        <title>Saroj Rai | Interactive Room</title>
        <meta name="description" content="Explore Saroj Rai's interactive 3D portfolio room." />
      </Head>
      <div style={{ width: '100vw', height: '100vh' }}>
        <AudioManagerProvider>
          {currentHotspotId && !isTransitioning && (
            <Button onClick={handleExitClick} position={'absolute'} top={'2rem'} left={'2rem'} zIndex={1000}>
              Go back
            </Button>
          )}

          <CursorWithAudioPrompt />
          <RoomScene
            currentView={currentView}
            currentHotspotId={currentHotspotId}
            isTransitioning={isTransitioning}
            handleHotspotClick={handleHotspotClick}
            handleTransitionComplete={handleTransitionComplete}
          />
        </AudioManagerProvider>
      </div>
    </>
  );
}
