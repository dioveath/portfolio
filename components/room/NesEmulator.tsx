import { Browser, type ButtonKey, Controller, type ControllerId } from 'jsnes';
import { useEffect, useRef } from 'react';

const romCache = new Map<string, Promise<ArrayBuffer>>();

const keyboard = {
  9: [1, Controller.BUTTON_SELECT, 'Tab'],
  13: [1, Controller.BUTTON_START, 'Enter'],
  37: [1, Controller.BUTTON_LEFT, 'Left'],
  38: [1, Controller.BUTTON_UP, 'Up'],
  39: [1, Controller.BUTTON_RIGHT, 'Right'],
  40: [1, Controller.BUTTON_DOWN, 'Down'],
  65: [1, Controller.BUTTON_A, 'A'],
  79: [1, Controller.BUTTON_B, 'O'],
  81: [1, Controller.BUTTON_A, 'Q'],
  83: [1, Controller.BUTTON_B, 'S'],
} satisfies Record<number, [ControllerId, ButtonKey, string]>;

interface NesEmulatorProps {
  romUrl: string;
  onCanvasReady: (canvas: HTMLCanvasElement | null) => void;
  onError: (error: Error) => void;
}

export default function NesEmulator({ romUrl, onCanvasReady, onError }: NesEmulatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let active = true;
    let emulator: Browser | null = null;
    let pausedForVisibility = false;
    let romRequest = romCache.get(romUrl);

    const syncEmulatorVisibility = () => {
      if (!emulator) return;

      if (document.hidden) {
        if (!pausedForVisibility) {
          emulator.stop();
          pausedForVisibility = true;
        }
        return;
      }

      if (pausedForVisibility) {
        pausedForVisibility = false;
        emulator.start();
      }
    };

    document.addEventListener('visibilitychange', syncEmulatorVisibility);

    if (!romRequest) {
      romRequest = fetch(romUrl).then((response) => {
        if (!response.ok) throw new Error(`Unable to load ROM (${response.status})`);
        return response.arrayBuffer();
      });
      romCache.set(romUrl, romRequest);
      void romRequest.catch(() => {
        if (romCache.get(romUrl) === romRequest) romCache.delete(romUrl);
      });
    }

    void romRequest
      .then((romData) => {
        if (!active) return;

        emulator = new Browser({
          container,
          romData,
          onError: (error) => {
            if (!active) return;
            onCanvasReady(null);
            onError(error);
          },
        });
        emulator.keyboard.setKeys(keyboard);
        syncEmulatorVisibility();

        const canvas = container.querySelector('canvas');
        if (!canvas) throw new Error('NES canvas was not created');
        onCanvasReady(canvas);
      })
      .catch((error: unknown) => {
        if (!active) return;
        emulator?.destroy();
        emulator = null;
        onCanvasReady(null);
        onError(error instanceof Error ? error : new Error('Unable to start NES emulator'));
      });

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', syncEmulatorVisibility);
      onCanvasReady(null);
      emulator?.destroy();
    };
  }, [onCanvasReady, onError, romUrl]);

  return <div ref={containerRef} aria-hidden="true" style={{ display: 'none' }} />;
}
