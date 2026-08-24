import { ContactShadows } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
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
import { HOTSPOTS } from './types';
import { VideoGameScreen } from './VideoGame';

type RoomSceneProps = {
  currentView: CameraPosition;
  currentHotspotId: HotspotId | null;
  isTransitioning: boolean;
  handleHotspotClick: (id: HotspotId) => void;
  handleTransitionComplete: () => void;
};

export default function RoomScene({
  currentView,
  currentHotspotId,
  isTransitioning,
  handleHotspotClick,
  handleTransitionComplete,
}: RoomSceneProps) {
  return (
    <Canvas shadows gl={{ antialias: true }}>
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
        basePosition={new THREE.Vector3(...currentView.position)}
        positionOffsetFactor={1}
        hoveringEffect={!isTransitioning && currentHotspotId === null}
      />
      <CameraController targetPosition={currentView} onTransitionComplete={handleTransitionComplete} />
      <RoomModel />

      {!isTransitioning &&
        currentHotspotId === null &&
        HOTSPOTS.map((hotspot) => <Hotspot key={hotspot.id} {...hotspot} onClick={handleHotspotClick} />)}

      {currentHotspotId === 'video_game' && !isTransitioning && (
        <NesEmulatorScreen romUrl="/assets/nes/kunio-kun-soccer.nes" position={new THREE.Vector3(0.4, 1, 1)} />
      )}

      {currentHotspotId === 'computer' && !isTransitioning && <WindowsPC3DScreen position={[-4.35, 1.4, -2]} />}

      {currentHotspotId === 'bed' && !isTransitioning && (
        <VideoGameScreen
          position3d={new THREE.Vector3(-3.7, 1.55, 2)}
          rotation3d={new THREE.Euler(0, -Math.PI / 4 + 0.07, 0)}
        />
      )}
    </Canvas>
  );
}
