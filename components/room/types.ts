type Vector3 = readonly [number, number, number];

export interface CameraPosition {
  readonly position: Vector3;
  readonly lookAt: Vector3;
}

interface HotspotDefinition {
  readonly id: string;
  readonly position: Vector3;
  readonly name: string;
  readonly cameraPosition: CameraPosition;
}

export const DEFAULT_ROOM_POSITION: CameraPosition = {
  position: [10, 10, 10],
  lookAt: [0, 0, 0],
};

const VIDEO_GAME_ROOM_POSITION: CameraPosition = {
  position: [0.4, 0.7, 3.5],
  lookAt: [0.4, 1, 0],
};

const BED_ROOM_POSITION: CameraPosition = {
  position: [-4.5, 1.5, 3],
  lookAt: [0, 1.4, -2],
};

const COMPUTER_ROOM_POSITION: CameraPosition = {
  position: [-4.35, 1.4, -0.5],
  lookAt: [-4.35, 1.4, -4],
};

const LIBRARY_ROOM_POSITION: CameraPosition = {
  position: [-2, 1.5, 2],
  lookAt: [0, 1.5, -2.5],
};

const EXIT_ROOM_POSITION: CameraPosition = {
  position: [6, 2, -2],
  lookAt: [-4, -4, -1],
};

export const HOTSPOTS = [
  {
    id: 'video_game',
    position: [0.4, 0.5, 2.7],
    name: 'Play Video Game',
    cameraPosition: VIDEO_GAME_ROOM_POSITION,
  },
  {
    id: 'bed',
    position: [-2.5, 0.5, 2],
    name: 'Go to Bed',
    cameraPosition: BED_ROOM_POSITION,
  },
  {
    id: 'computer',
    position: [-4, 0.5, -0.5],
    name: 'Use Computer',
    cameraPosition: COMPUTER_ROOM_POSITION,
  },
  {
    id: 'library',
    position: [-1, 0.5, -1],
    name: 'Browse Library',
    cameraPosition: LIBRARY_ROOM_POSITION,
  },
  {
    id: 'exit',
    position: [4.4, 0.5, -2],
    name: 'Exit Room',
    cameraPosition: EXIT_ROOM_POSITION,
  },
] as const satisfies readonly HotspotDefinition[];

export type HotspotId = (typeof HOTSPOTS)[number]['id'];

export type Hotspot = Omit<HotspotDefinition, 'id'> & {
  readonly id: HotspotId;
};
