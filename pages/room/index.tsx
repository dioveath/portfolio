import { Box, Button, Flex, Grid, IconButton, Text } from '@chakra-ui/react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LuCamera } from 'react-icons/lu';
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [photoCount, setPhotoCount] = useState(0);
  const {
    phase,
    currentView,
    currentHotspotId,
    isTransitioning,
    canGoBack,
    canEnterPhotoMode,
    isFading,
    selectHotspot,
    goBack,
    enterPhotoMode,
    completeCameraTransition,
  } = useRoomNavigation();

  useEffect(() => {
    void router.prefetch('/');
    unlockAchievement('room');
  }, [router]);

  useEffect(() => {
    if (!canGoBack) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      goBack();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canGoBack, goBack]);

  const takePhoto = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `raisaroj-room-${Date.now()}.png`;
    link.click();
    setPhotoCount((count) => count + 1);
    unlockAchievement('photo');
  };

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
          <Flex position="absolute" top="2rem" left="2rem" zIndex={1000} gap="2">
            {canGoBack && (
              <Button onClick={goBack} aria-keyshortcuts="Escape">
                Go back (Esc)
              </Button>
            )}
            {canEnterPhotoMode && (
              <IconButton aria-label="Photo mode" onClick={enterPhotoMode}>
                <LuCamera />
              </IconButton>
            )}
          </Flex>

          {phase === 'photo' && (
            <IconButton
              aria-label="Take photo"
              onClick={takePhoto}
              size="2xl"
              colorPalette="red"
              position="absolute"
              bottom="2rem"
              left="50%"
              transform="translateX(-50%)"
              zIndex={1000}
              boxShadow="0 0 32px rgba(239, 68, 68, 0.6)"
            >
              <LuCamera />
            </IconButton>
          )}

          <AnimatePresence>
            {photoCount > 0 && (
              <MotionBox
                key={photoCount}
                aria-hidden="true"
                position="fixed"
                inset={0}
                zIndex={1001}
                background="white"
                pointerEvents="none"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          {phase === 'active' && currentHotspotId === 'library' && (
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
            canvasRef={canvasRef}
            phase={phase}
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
