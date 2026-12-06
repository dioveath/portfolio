import { useEffect } from 'react';
import { unlockAchievement } from './Achievements';

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
const STICK_THRESHOLD = 0.5;
const SCROLL_DEADZONE = 0.2;
const SCROLL_SPEED = 24;
const SCROLL_AXIS = 3;

function moveFocus(active: HTMLElement, dx: number, dy: number) {
  const from = active === document.body ? new DOMRect() : active.getBoundingClientRect();
  const target = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)]
    .filter((element) => element !== active && element.checkVisibility())
    .map((element) => {
      const rect = element.getBoundingClientRect();
      const x = rect.x + rect.width / 2 - (from.x + from.width / 2);
      const y = rect.y + rect.height / 2 - (from.y + from.height / 2);
      return { element, along: x * dx + y * dy, distance: x * dx + y * dy + Math.abs(x * dy - y * dx) * 2 };
    })
    .filter(({ along }) => along > 0)
    .sort((a, b) => a.distance - b.distance)[0]?.element;

  target?.focus({ focusVisible: true } as FocusOptions);
  target?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
}

const CONTROLS: { button: number; stick?: [axis: number, sign: number]; act: (active: HTMLElement) => void }[] = [
  { button: 0, act: (active) => active !== document.body && active.click() },
  { button: 1, act: (active) => active.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) },
  { button: 12, stick: [1, -1], act: (active) => moveFocus(active, 0, -1) },
  { button: 13, stick: [1, 1], act: (active) => moveFocus(active, 0, 1) },
  { button: 14, stick: [0, -1], act: (active) => moveFocus(active, -1, 0) },
  { button: 15, stick: [0, 1], act: (active) => moveFocus(active, 1, 0) },
];

export default function GamepadNavigation() {
  useEffect(() => {
    let frame = 0;
    let previous: boolean[] = [];

    const poll = () => {
      const pad = navigator.getGamepads().find((gamepad) => gamepad !== null);
      if (!pad) {
        frame = 0;
        return;
      }

      const pressed = CONTROLS.map(({ button, stick }) =>
        Boolean(pad.buttons[button]?.pressed || (stick && pad.axes[stick[0]] * stick[1] > STICK_THRESHOLD)),
      );
      const active = document.activeElement instanceof HTMLElement ? document.activeElement : document.body;
      for (const [index, { act }] of CONTROLS.entries()) {
        if (pressed[index] && !previous[index]) act(active);
      }
      previous = pressed;

      const scroll = pad.axes[SCROLL_AXIS] ?? 0;
      if (Math.abs(scroll) > SCROLL_DEADZONE) window.scrollBy(0, scroll * SCROLL_SPEED);

      frame = requestAnimationFrame(poll);
    };

    const handleConnected = () => {
      unlockAchievement('gamepad');
      if (!frame) frame = requestAnimationFrame(poll);
    };

    window.addEventListener('gamepadconnected', handleConnected);
    return () => {
      window.removeEventListener('gamepadconnected', handleConnected);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
