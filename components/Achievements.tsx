import { Box, Button, Flex, Popover, Portal, Stack, Text } from '@chakra-ui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { LuCircleCheck, LuLock, LuTrophy } from 'react-icons/lu';
import { ACHIEVEMENT_UNLOCK_EVENT, ACHIEVEMENTS, type AchievementId } from '../config/achievements';

const STORAGE_KEY = 'achievements';
const TOAST_DURATION_MS = 4000;
const MotionFlex = motion.create(Flex);

const glass = {
  background: 'rgba(255, 255, 255, 0.75)',
  borderWidth: '1px',
  borderColor: 'border',
  boxShadow: '0 8px 32px rgba(239, 68, 68, 0.25)',
  css: { backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' },
  _dark: { background: 'rgba(17, 17, 17, 0.75)' },
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(ACHIEVEMENT_UNLOCK_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(ACHIEVEMENT_UNLOCK_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
};

const readUnlocked = () => localStorage.getItem(STORAGE_KEY) ?? '[]';

export function unlockAchievement(id: AchievementId) {
  const unlocked: AchievementId[] = JSON.parse(readUnlocked());
  if (unlocked.includes(id)) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...unlocked, id]));
  window.dispatchEvent(new CustomEvent(ACHIEVEMENT_UNLOCK_EVENT, { detail: id }));
}

export function AchievementNotification() {
  const [latest, setLatest] = useState<AchievementId | null>(null);

  useEffect(() => {
    const showLatest = (event: CustomEvent<AchievementId>) => setLatest(event.detail);
    window.addEventListener(ACHIEVEMENT_UNLOCK_EVENT, showLatest);
    return () => window.removeEventListener(ACHIEVEMENT_UNLOCK_EVENT, showLatest);
  }, []);

  useEffect(() => {
    if (!latest) return;
    const timer = window.setTimeout(() => setLatest(null), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [latest]);

  return (
    <Flex position="fixed" right="4" bottom="4" zIndex="toast" pointerEvents="none">
      <AnimatePresence>
        {latest && (
          <MotionFlex
            key={latest}
            role="status"
            align="center"
            gap="3"
            px="4"
            py="3"
            maxWidth="20rem"
            {...glass}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <Box as={LuTrophy} boxSize="6" color="red.500" flexShrink={0} />
            <Text fontWeight="600">{ACHIEVEMENTS[latest]}</Text>
          </MotionFlex>
        )}
      </AnimatePresence>
    </Flex>
  );
}

export function AchievementMenu() {
  const unlocked: AchievementId[] = JSON.parse(useSyncExternalStore(subscribe, readUnlocked, () => '[]'));

  return (
    <Popover.Root positioning={{ placement: 'bottom-end' }}>
      <Popover.Trigger asChild>
        <Button aria-label="Achievements" variant="ghost" px={{ base: 2, md: 3 }} fontWeight="700">
          <Box as={LuTrophy} color="red.500" />
          <Box as="span" hideBelow="sm">
            {unlocked.length}/{Object.keys(ACHIEVEMENTS).length}
          </Box>
        </Button>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content width="min(20rem, calc(100vw - 2rem))">
            <Popover.Body>
              <Popover.Title fontWeight="600" mb="3">
                Achievements
              </Popover.Title>
              <Stack as="ul" gap="2">
                {(Object.keys(ACHIEVEMENTS) as AchievementId[]).map((id) => {
                  const done = unlocked.includes(id);
                  return (
                    <Flex
                      as="li"
                      key={id}
                      align="center"
                      gap="2"
                      opacity={done ? 1 : 0.45}
                      color={done ? 'fg' : 'fg.muted'}
                    >
                      <Box as={done ? LuCircleCheck : LuLock} flexShrink={0} />
                      <Text fontSize="sm">{ACHIEVEMENTS[id]}</Text>
                    </Flex>
                  );
                })}
              </Stack>
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}
