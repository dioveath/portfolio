import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { useAudioManagerContext } from '../context/AudioManagerContext';
import { AmbientAudio } from './AmbientAudio';

interface AudioLayersProps {
  active: boolean;
  fadeDuration?: number;
}

export function RoomAmbientAudioLayers({ active, fadeDuration }: AudioLayersProps) {
  const { camera } = useThree();
  const { listener, audioState } = useAudioManagerContext();

  useEffect(() => {
    if (!listener) return;

    camera.add(listener);
    return () => {
      camera.remove(listener);
    };
  }, [camera, listener]);

  return (
    <>
      <AmbientAudio
        url="/assets/audios/music/relaxing_piano.mp3"
        listener={listener ?? undefined}
        audioState={audioState}
        position={[10, 5, -15]}
        isActive={active}
        minVolume={0.05}
        maxVolume={0.1}
        fadeDuration={fadeDuration}
        autoplay
        loop
      />
      <AmbientAudio
        url="/assets/audios/music/room_clock.mp3"
        listener={listener ?? undefined}
        audioState={audioState}
        position={[10, 5, -15]}
        isActive={active}
        minVolume={0.05}
        maxVolume={0.75}
        fadeDuration={fadeDuration}
        autoplay
        loop
      />
    </>
  );
}
