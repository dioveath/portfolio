import { useLoader } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface AmbientAudioProps {
  url: string;
  listener?: THREE.AudioListener;
  audioState: AudioContextState | null;
  position?: [number, number, number];
  isActive: boolean;
  fadeDuration?: number;
  loop?: boolean;
  distance?: number;
  autoplay?: boolean;
  minVolume?: number;
  maxVolume?: number;
}

export function AmbientAudio({
  url,
  listener,
  audioState,
  position = [0, 0, 0],
  isActive,
  fadeDuration = 1,
  loop = true,
  distance = 15,
  autoplay = false,
  minVolume = 0,
  maxVolume = 1,
}: AmbientAudioProps) {
  const buffer = useLoader(THREE.AudioLoader, url);
  const audio = useMemo(() => (listener ? new THREE.PositionalAudio(listener) : null), [listener]);

  useEffect(() => {
    if (!audio) return;

    audio.setBuffer(buffer);
    audio.setRefDistance(distance);
    audio.setLoop(loop);
    audio.setVolume(minVolume);

    // React Strict Mode replays effects in development. Reconnect the panner
    // so each setup fully reverses the previous cleanup.
    audio.panner.connect(audio.gain);

    return () => {
      if (audio.isPlaying) audio.stop();
      audio.disconnect();
    };
  }, [audio, buffer, distance, loop, minVolume]);

  useEffect(() => {
    if (!audio) return;

    const startVolume = audio.getVolume();
    const endVolume = isActive ? maxVolume : minVolume;
    const startTime = performance.now();
    let animationFrame = 0;

    const fadeVolume = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / fadeDuration, 1);
      audio.setVolume(startVolume + (endVolume - startVolume) * progress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(fadeVolume);
      }
    };

    animationFrame = requestAnimationFrame(fadeVolume);

    return () => cancelAnimationFrame(animationFrame);
  }, [audio, fadeDuration, isActive, maxVolume, minVolume]);

  useEffect(() => {
    if (!audio || !autoplay || !isActive || audioState !== 'running' || !audio.buffer || audio.isPlaying) return;
    audio.play();
  }, [audio, audioState, autoplay, isActive]);

  return audio ? <primitive object={audio} position={position} /> : null;
}
