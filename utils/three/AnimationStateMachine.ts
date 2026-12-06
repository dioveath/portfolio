import * as THREE from 'three';
import type { InputState } from '../hooks/useInput';

export interface AnimationActionMap {
  [state: string]: THREE.AnimationAction;
}

export interface AnimationTransition {
  from: string[];
  to: string;
  condition: (input: InputState) => boolean;
  blendDuration?: number;
  loop?: boolean;
  count?: number;
  lockUntilFinished?: boolean;
}

export interface AnimationSequenceItem {
  state: string;
  count: number;
  loop?: boolean;
}

export class AnimationStateMachine {
  private mixer: THREE.AnimationMixer;
  private actions: AnimationActionMap;
  private currentState: string;
  private transitions: AnimationTransition[] = [];
  private defaultBlendDuration: number;

  private sequenceQueue: AnimationSequenceItem[] = [];
  private currentLoopCount: number = 0;
  private onSequenceComplete?: () => void;

  private transitionLocked: boolean = false;

  constructor(
    mixer: THREE.AnimationMixer,
    actions: AnimationActionMap,
    initialState: string,
    defaultBlendDuration: number = 0.3,
  ) {
    this.mixer = mixer;
    this.actions = actions;
    this.currentState = initialState;
    this.defaultBlendDuration = defaultBlendDuration;

    this.activateState(initialState, 0, true, Infinity);
  }

  public addTransition(transition: AnimationTransition) {
    this.transitions.push(transition);
  }

  public update(input: InputState) {
    if (this.sequenceQueue.length > 0) return;
    if (this.transitionLocked) return;

    for (const transition of this.transitions) {
      if (transition.from.includes(this.currentState) && transition.condition(input)) {
        this.transitionTo(
          transition.to,
          transition.blendDuration,
          transition.loop,
          transition.count,
          transition.lockUntilFinished,
        );
        break;
      }
    }
  }

  private transitionTo(
    newState: string,
    blendDuration?: number,
    loop?: boolean,
    count?: number,
    lockUntilFinished?: boolean,
  ) {
    if (newState === this.currentState) return;

    const fromAction = this.actions[this.currentState];
    const toAction = this.actions[newState];
    const duration = blendDuration !== undefined ? blendDuration : this.defaultBlendDuration;
    const shouldLoop = loop !== undefined ? loop : true;
    const loopCount = shouldLoop ? (count !== undefined ? count : Infinity) : 1;

    if (fromAction && toAction) {
      fromAction.fadeOut(duration);
      toAction.setLoop(shouldLoop ? THREE.LoopRepeat : THREE.LoopOnce, loopCount);
      toAction.clampWhenFinished = !shouldLoop;
      toAction.reset().fadeIn(duration).play();
    } else if (toAction) {
      toAction.setLoop(shouldLoop ? THREE.LoopRepeat : THREE.LoopOnce, loopCount);
      toAction.clampWhenFinished = !shouldLoop;
      toAction.reset().fadeIn(duration).play();
    }
    this.currentState = newState;

    if (lockUntilFinished) {
      if (loopCount === Infinity) {
        console.warn(
          `AnimationStateMachine: Cannot lock transition on infinite loop animation for state "${newState}".`,
        );
      } else {
        this.transitionLocked = true;
        const onFinished = (event: THREE.AnimationMixerEventMap['finished']) => {
          if (event.action === toAction) {
            this.mixer.removeEventListener('finished', onFinished);
            this.transitionLocked = false;
          }
        };
        this.mixer.addEventListener('finished', onFinished);
      }
    }
  }

  private activateState(newState: string, blendDuration: number, loop: boolean, count: number) {
    const action = this.actions[newState];
    if (action) {
      action.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? count : 1);
      action.clampWhenFinished = !loop;
      action.reset().fadeIn(blendDuration).play();
    }
    this.currentState = newState;
  }

  public playSequence(sequence: AnimationSequenceItem[], onComplete?: () => void) {
    this.sequenceQueue = [...sequence];
    this.onSequenceComplete = onComplete;
    this.playNextInSequence();
  }

  private playNextInSequence() {
    if (this.sequenceQueue.length === 0) {
      if (this.onSequenceComplete) this.onSequenceComplete();
      return;
    }
    const next = this.sequenceQueue.shift();
    if (!next) return;

    const action = this.actions[next.state];
    if (!action) return;
    const shouldLoop = next.loop !== undefined ? next.loop : true;
    const loopCount = shouldLoop ? next.count : 1;

    action.setLoop(shouldLoop ? THREE.LoopRepeat : THREE.LoopOnce, loopCount);
    action.clampWhenFinished = !shouldLoop;
    action.reset().fadeIn(this.defaultBlendDuration).play();
    this.currentState = next.state;
    this.currentLoopCount = 0;

    if (shouldLoop) {
      const onLoop = (event: THREE.AnimationMixerEventMap['loop']) => {
        if (event.action === action) {
          this.currentLoopCount++;
          if (this.currentLoopCount >= next.count) {
            this.mixer.removeEventListener('loop', onLoop);
            action.stop();
            setTimeout(() => this.playNextInSequence(), this.defaultBlendDuration * 1000);
          }
        }
      };
      this.mixer.addEventListener('loop', onLoop);
    } else {
      const onFinished = (event: THREE.AnimationMixerEventMap['finished']) => {
        if (event.action === action) {
          this.mixer.removeEventListener('finished', onFinished);
          setTimeout(() => this.playNextInSequence(), this.defaultBlendDuration * 1000);
        }
      };
      this.mixer.addEventListener('finished', onFinished);
    }
  }

  public getCurrentState(): string {
    return this.currentState;
  }
}
