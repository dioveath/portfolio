import { ContactShadows, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import type { Ref } from 'react';
import * as THREE from 'three';
import { CameraController } from './CameraController';
import { Hotspot } from './Hotspot';
import { MouseOrbitCamera } from './MouseOrbitCamera';
import { NesEmulatorScreen } from './NesEmulatorScreen';
import WindowsPC3DScreen from './PCScreen';
import { RoomAmbientAudioLayers } from './RoomAmbientAudioLayers';
import { RoomModel } from './RoomModel';
import SkySphere from './SkySphere';
import type { CameraPosition, HotspotId } from './types';
import { DEFAULT_ROOM_POSITION, HOTSPOTS } from './types';
import type { RoomPhase } from './useRoomNavigation';
import { VideoGameScreen } from './VideoGame';

const OVERVIEW_CAMERA_POSITION = new THREE.Vector3(...DEFAULT_ROOM_POSITION.position);
const ROOM_INTERIOR = new THREE.Box3(new THREE.Vector3(-4.8, 0.3, -2.8), new THREE.Vector3(5.8, Infinity, 3.8));

type RoomSceneProps = {
  canvasRef: Ref<HTMLCanvasElement>;
  phase: RoomPhase;
  currentView: CameraPosition;
  currentHotspotId: HotspotId | null;
  isTransitioning: boolean;
  handleHotspotClick: (id: HotspotId) => void;
  handleTransitionComplete: () => void;
};

export default function RoomScene({
  canvasRef,
  phase,
  currentView,
  currentHotspotId,
  isTransitioning,
  handleHotspotClick,
  handleTransitionComplete,
}: RoomSceneProps) {
  return (
    <Canvas ref={canvasRef} shadows gl={{ antialias: true, preserveDrawingBuffer: true }}>
      <ambientLight intensity={0.5} />
      <pointLight
        position={[10, 10, 10]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <ContactShadows position={[0, -0.2, 0]} opacity={0.5} scale={10} blur={2} far={10} />

      <SkySphere />
      <RoomAmbientAudioLayers active={currentHotspotId === null} fadeDuration={1} />

      <MouseOrbitCamera
        basePosition={OVERVIEW_CAMERA_POSITION}
        positionOffsetFactor={1}
        hoveringEffect={phase === 'overview'}
      />
      <CameraController targetPosition={currentView} onTransitionComplete={handleTransitionComplete} />
      <RoomModel />

      {phase === 'photo' && (
        <OrbitControls
          target={new THREE.Vector3(...currentView.lookAt)}
          enableDamping
          enablePan={false}
          onChange={(event) => {
            if (!currentHotspotId) return;
            const { object, target } = event.target;
            object.position.clamp(ROOM_INTERIOR.min, ROOM_INTERIOR.max);
            object.lookAt(target);
          }}
        />
      )}

      {phase === 'overview' &&
        HOTSPOTS.map((hotspot) => <Hotspot key={hotspot.id} {...hotspot} onClick={handleHotspotClick} />)}

      {currentHotspotId === 'video_game' && !isTransitioning && (
        <NesEmulatorScreen romUrl="/assets/nes/kunio-kun-soccer.nes" position={new THREE.Vector3(0.4, 1, 1)} />
      )}

      {currentHotspotId === 'computer' && !isTransitioning && (
        <WindowsPC3DScreen position={[-4.35, 1.4, -2]} interactive={phase !== 'photo'} />
      )}

      {currentHotspotId === 'bed' && !isTransitioning && (
        <VideoGameScreen
          position3d={new THREE.Vector3(-3.7, 1.55, 2)}
          rotation3d={new THREE.Euler(0, -Math.PI / 4 + 0.07, 0)}
        />
      )}
    </Canvas>
  );
}
