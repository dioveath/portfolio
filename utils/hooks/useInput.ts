import { useEffect, useRef } from 'react';

export interface InputState {
  keys: Record<string, boolean>;
}

export const useInput = (): InputState => {
  const input = useRef<InputState>({ keys: {} });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      input.current.keys[event.key] = true;
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      input.current.keys[event.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return input.current;
};
