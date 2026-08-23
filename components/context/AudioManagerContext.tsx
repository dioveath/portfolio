import { createContext, type ReactNode, useContext } from 'react';
import type * as THREE from 'three';
import { useAudioManager } from '@/utils/hooks/audio/useAudioManager';

interface AudioManagerContextValue {
  listener: THREE.AudioListener | null;
  audioState: AudioContextState | null;
}

const AudioManagerContext = createContext<AudioManagerContextValue | null>(null);

export function AudioManagerProvider({ children }: { children: ReactNode }) {
  const value = useAudioManager();
  return <AudioManagerContext.Provider value={value}>{children}</AudioManagerContext.Provider>;
}

export function useAudioManagerContext() {
  const context = useContext(AudioManagerContext);
  if (!context) {
    throw new Error('useAudioManagerContext must be used within AudioManagerProvider');
  }
  return context;
}
