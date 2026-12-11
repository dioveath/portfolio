import { Html } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useAudioManagerContext } from '../context/AudioManagerContext';

const PC_URL = 'https://webwindowspc.vercel.app/';
const PC_ORIGIN = new URL(PC_URL).origin;

interface WindowsPC3DScreenProps {
  position: [number, number, number];
  interactive: boolean;
}

export default function WindowsPC3DScreen({ position, interactive }: WindowsPC3DScreenProps) {
  useClickSfxOnElement();

  return (
    <Html
      transform
      occlude
      position={position}
      scale={[0.5, 0.5, 1]}
      distanceFactor={1}
      pointerEvents={interactive ? 'auto' : 'none'}
    >
      <div style={{ padding: '4rem', backgroundColor: 'rgb(100, 100, 100)', borderRadius: '1rem' }}>
        <iframe src={PC_URL} title="Interactive Windows PC" style={{ width: '1280px', height: '1024px', border: 0 }} />
      </div>
    </Html>
  );
}

function useClickSfxOnElement() {
  const { listener } = useAudioManagerContext();
  const audioLoaderRef = useRef(new THREE.AudioLoader());
  const leftClickSoundRef = useRef<THREE.Audio | null>(null);
  const rightClickSoundRef = useRef<THREE.Audio | null>(null);

  useEffect(() => {
    if (!listener) return;

    const leftClickSound = new THREE.Audio(listener);
    const rightClickSound = new THREE.Audio(listener);
    leftClickSoundRef.current = leftClickSound;
    rightClickSoundRef.current = rightClickSound;

    audioLoaderRef.current.load(
      '/assets/audios/sfx/left_click.mp3',
      (buffer) => {
        leftClickSound.setBuffer(buffer);
        leftClickSound.setVolume(1);
      },
      undefined,
      (error) => console.error('Error loading left-click sound:', error),
    );

    audioLoaderRef.current.load(
      '/assets/audios/sfx/right_click.mp3',
      (buffer) => {
        rightClickSound.setBuffer(buffer);
        rightClickSound.setVolume(1);
      },
      undefined,
      (error) => console.error('Error loading right-click sound:', error),
    );

    return () => {
      for (const sound of [leftClickSound, rightClickSound]) {
        if (sound.isPlaying) sound.stop();
        sound.disconnect();
      }
      leftClickSoundRef.current = null;
      rightClickSoundRef.current = null;
    };
  }, [listener]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== PC_ORIGIN || event.data?.type !== 'click') return;

      const sound = event.data.button === 2 ? rightClickSoundRef.current : leftClickSoundRef.current;
      if (!sound?.buffer) return;
      if (sound.isPlaying) sound.stop();
      sound.play();
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);
}
