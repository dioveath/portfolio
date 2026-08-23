import { type ButtonKey, Controller, type ControllerId, NES } from 'jsnes';
import { useEffect, useRef } from 'react';

const SCREEN_WIDTH = 256;
const SCREEN_HEIGHT = 240;
const FRAMEBUFFER_SIZE = SCREEN_WIDTH * SCREEN_HEIGHT;
const AUDIO_BUFFERING = 512;
const SAMPLE_COUNT = 4 * 1024;
const SAMPLE_MASK = SAMPLE_COUNT - 1;

interface NesEmulatorProps {
  romUrl: string;
  canvasId?: string;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

function getButton(code: string): ButtonKey | null {
  switch (code) {
    case 'ArrowUp':
      return Controller.BUTTON_UP;
    case 'ArrowDown':
      return Controller.BUTTON_DOWN;
    case 'ArrowLeft':
      return Controller.BUTTON_LEFT;
    case 'ArrowRight':
      return Controller.BUTTON_RIGHT;
    case 'KeyA':
    case 'KeyQ':
      return Controller.BUTTON_A;
    case 'KeyS':
    case 'KeyO':
      return Controller.BUTTON_B;
    case 'Tab':
      return Controller.BUTTON_SELECT;
    case 'Enter':
      return Controller.BUTTON_START;
    default:
      return null;
  }
}

export default function NesEmulator({ romUrl, canvasId = 'nes-emulator-canvas', onCanvasReady }: NesEmulatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    canvas.id = canvasId;
    context.fillStyle = 'black';
    context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    const image = context.getImageData(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    const frameBuffer = new ArrayBuffer(image.data.length);
    const frameBuffer8 = new Uint8ClampedArray(frameBuffer);
    const frameBuffer32 = new Uint32Array(frameBuffer);
    const audioSamplesLeft = new Float32Array(SAMPLE_COUNT);
    const audioSamplesRight = new Float32Array(SAMPLE_COUNT);
    let audioWriteCursor = 0;
    let audioReadCursor = 0;
    let animationFrame = 0;

    const audioContext = new AudioContext();
    const scriptProcessor = audioContext.createScriptProcessor(AUDIO_BUFFERING, 0, 2);

    const nes = new NES({
      onFrame: (frameBuffer24) => {
        for (let index = 0; index < FRAMEBUFFER_SIZE; index++) {
          frameBuffer32[index] = 0xff000000 | frameBuffer24[index];
        }
      },
      onAudioSample: (left, right) => {
        audioSamplesLeft[audioWriteCursor] = left;
        audioSamplesRight[audioWriteCursor] = right;
        audioWriteCursor = (audioWriteCursor + 1) & SAMPLE_MASK;
      },
    });

    const remainingAudio = () => (audioWriteCursor - audioReadCursor) & SAMPLE_MASK;

    scriptProcessor.onaudioprocess = (event) => {
      const output = event.outputBuffer;
      if (remainingAudio() < AUDIO_BUFFERING) nes.frame();

      const left = output.getChannelData(0);
      const right = output.getChannelData(1);
      for (let index = 0; index < output.length; index++) {
        const sourceIndex = (audioReadCursor + index) & SAMPLE_MASK;
        left[index] = audioSamplesLeft[sourceIndex];
        right[index] = audioSamplesRight[sourceIndex];
      }
      audioReadCursor = (audioReadCursor + output.length) & SAMPLE_MASK;
    };
    scriptProcessor.connect(audioContext.destination);

    const drawFrame = () => {
      image.data.set(frameBuffer8);
      context.putImageData(image, 0, 0);
      animationFrame = requestAnimationFrame(drawFrame);
    };

    const handleKeyboard = (callback: (controller: ControllerId, button: ButtonKey) => void, event: KeyboardEvent) => {
      const button = getButton(event.code);
      if (button === null) return;
      event.preventDefault();
      callback(1, button);
    };
    const handleKeyDown = (event: KeyboardEvent) => handleKeyboard(nes.buttonDown, event);
    const handleKeyUp = (event: KeyboardEvent) => handleKeyboard(nes.buttonUp, event);
    const resumeAudio = () => {
      if (audioContext.state === 'suspended') void audioContext.resume();
    };

    const abortController = new AbortController();
    const loadRom = async () => {
      try {
        const response = await fetch(romUrl, { signal: abortController.signal });
        if (!response.ok) throw new Error(`Unable to load ROM (${response.status})`);
        nes.loadROM(await response.arrayBuffer());
        drawFrame();
      } catch (error) {
        if (!abortController.signal.aborted) console.error('Error loading ROM:', error);
      }
    };

    onCanvasReady?.(canvas);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('pointerdown', resumeAudio);
    void loadRom();

    return () => {
      abortController.abort();
      cancelAnimationFrame(animationFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('pointerdown', resumeAudio);
      scriptProcessor.disconnect();
      void audioContext.close();
      onCanvasReady?.(null);
    };
  }, [canvasId, onCanvasReady, romUrl]);

  return <canvas ref={canvasRef} width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={{ display: 'none' }} />;
}
