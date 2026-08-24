import { useEffect, useState } from 'react';
import * as THREE from 'three';

export function useAudioManager() {
  const [listener, setListener] = useState<THREE.AudioListener | null>(null);
  const [audioState, setAudioState] = useState<AudioContextState | null>(null);

  useEffect(() => {
    const audioListener = new THREE.AudioListener();
    const { context } = audioListener;

    const updateAudioState = () => setAudioState(context.state);
    const resumeAudioContext = () => {
      if (context.state !== 'suspended') {
        updateAudioState();
        return;
      }

      void context
        .resume()
        .catch((error: unknown) => console.error('Unable to resume room audio:', error))
        .finally(updateAudioState);
    };

    setListener(audioListener);
    updateAudioState();
    context.addEventListener('statechange', updateAudioState);
    document.addEventListener('pointerdown', resumeAudioContext);

    return () => {
      document.removeEventListener('pointerdown', resumeAudioContext);
      context.removeEventListener('statechange', updateAudioState);
      audioListener.gain.disconnect();
    };
  }, []);

  return { listener, audioState };
}
