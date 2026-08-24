import { Cursor2D } from '../Cursor2D';
import { useAudioManagerContext } from '../context/AudioManagerContext';

export function CursorWithAudioPrompt() {
  const { audioState } = useAudioManagerContext();
  return <Cursor2D isPromptActive={audioState !== null && audioState !== 'running'} />;
}
