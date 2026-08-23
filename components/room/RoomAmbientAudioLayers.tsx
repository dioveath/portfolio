import { useAudioManagerContext } from '../context/AudioManagerContext';
import { AmbientAudio } from './AmbientAudio';

interface AudioLayersProps {
  active: boolean;
  fadeDuration?: number;
}

export function RoomAmbientAudioLayers({ active, fadeDuration }: AudioLayersProps) {
  const { listener } = useAudioManagerContext();

  return (
    <>
      <AmbientAudio
        url="/assets/audios/music/relaxing_piano.mp3"
        listener={listener ?? undefined}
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
