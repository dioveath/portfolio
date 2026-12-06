import { Box, Button, Grid, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCallback, useEffect } from 'react';
import { unlockAchievement } from '@/components/Achievements';
import { AudioManagerProvider } from '@/components/context/AudioManagerContext';
import { CursorWithAudioPrompt } from '@/components/room/CursorWithAudioPrompt';
import { ExitFade } from '@/components/room/ExitFade';
import { useRoomNavigation } from '@/components/room/useRoomNavigation';
import WorkCard from '@/components/WorkCard';
import { COLLECTIONS } from '@/data/works';

const RoomScene = dynamic(() => import('@/components/room/RoomScene'), { ssr: false });
const MotionBox = motion.create(Box);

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
    unlockAchievement('room');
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

          {canReturn && currentHotspotId === 'library' && (
            <MotionBox
              as="section"
              aria-label="Library"
              position="absolute"
              top="2rem"
              right="2rem"
              bottom="5.5rem"
              width="min(46rem, calc(100vw - 4rem))"
              overflowY="auto"
              p="6"
              zIndex={1000}
              background="rgba(255, 255, 255, 0.85)"
              borderWidth="1px"
              borderColor="border"
              css={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
              _dark={{ background: 'rgba(17, 17, 17, 0.85)' }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {Object.values(COLLECTIONS).map(({ title, heading, items }) => (
                <Box key={title} as="section" _notFirst={{ mt: '10' }}>
                  <Text fontSize="2xl" fontWeight="500" mb="4">
                    {heading}
                  </Text>
                  <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap="4">
                    {items.map((item) => (
                      <WorkCard key={item.name} work={item} />
                    ))}
                  </Grid>
                </Box>
              ))}
            </MotionBox>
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
