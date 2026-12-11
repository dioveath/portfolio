import { useCallback, useReducer } from 'react';
import { unlockAchievement } from '../Achievements';
import { type CameraPosition, DEFAULT_ROOM_POSITION, HOTSPOTS, type HotspotId } from './types';

export type RoomPhase = 'overview' | 'entering' | 'active' | 'returning' | 'exiting' | 'fading' | 'photo';

interface RoomNavigationState {
  phase: RoomPhase;
  currentView: CameraPosition;
  currentHotspotId: HotspotId | null;
}

type RoomNavigationAction =
  | { type: 'SELECT_HOTSPOT'; hotspotId: HotspotId }
  | { type: 'GO_BACK' }
  | { type: 'ENTER_PHOTO_MODE' }
  | { type: 'CAMERA_TRANSITION_COMPLETED' };

const INITIAL_STATE: RoomNavigationState = {
  phase: 'overview',
  currentView: DEFAULT_ROOM_POSITION,
  currentHotspotId: null,
};

export function roomNavigationReducer(state: RoomNavigationState, action: RoomNavigationAction): RoomNavigationState {
  switch (action.type) {
    case 'SELECT_HOTSPOT': {
      if (state.phase !== 'overview') return state;

      const hotspot = HOTSPOTS.find(({ id }) => id === action.hotspotId);
      if (!hotspot) return state;

      return {
        phase: hotspot.id === 'exit' ? 'exiting' : 'entering',
        currentView: hotspot.cameraPosition,
        currentHotspotId: hotspot.id,
      };
    }

    case 'GO_BACK':
      if (state.phase === 'photo') {
        return {
          ...state,
          phase: state.currentHotspotId ? 'active' : 'returning',
          currentView: { ...state.currentView },
        };
      }
      if (state.phase !== 'active') return state;
      return {
        ...state,
        phase: 'returning',
        currentView: DEFAULT_ROOM_POSITION,
      };

    case 'ENTER_PHOTO_MODE':
      if (state.phase !== 'overview' && state.phase !== 'active') return state;
      return { ...state, phase: 'photo' };

    case 'CAMERA_TRANSITION_COMPLETED':
      if (state.phase === 'entering') return { ...state, phase: 'active' };
      if (state.phase === 'exiting') return { ...state, phase: 'fading' };
      if (state.phase === 'returning') return INITIAL_STATE;
      return state;
  }
}

export function useRoomNavigation() {
  const [state, dispatch] = useReducer(roomNavigationReducer, INITIAL_STATE);

  const selectHotspot = useCallback((hotspotId: HotspotId) => {
    dispatch({ type: 'SELECT_HOTSPOT', hotspotId });
    unlockAchievement(hotspotId);
  }, []);

  const goBack = useCallback(() => {
    if (state.phase === 'overview') {
      selectHotspot('exit');
      return;
    }
    dispatch({ type: 'GO_BACK' });
  }, [state.phase, selectHotspot]);

  const enterPhotoMode = useCallback(() => {
    dispatch({ type: 'ENTER_PHOTO_MODE' });
  }, []);

  const completeCameraTransition = useCallback(() => {
    dispatch({ type: 'CAMERA_TRANSITION_COMPLETED' });
  }, []);

  const isTransitioning = state.phase === 'entering' || state.phase === 'returning' || state.phase === 'exiting';

  return {
    ...state,
    isTransitioning,
    canGoBack: state.phase === 'overview' || state.phase === 'active' || state.phase === 'photo',
    canEnterPhotoMode: state.phase === 'overview' || state.phase === 'active',
    isFading: state.phase === 'fading',
    selectHotspot,
    goBack,
    enterPhotoMode,
    completeCameraTransition,
  };
}
