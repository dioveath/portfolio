import { Html, useAnimations } from '@react-three/drei';
import { type ThreeEvent, useLoader } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import type * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { HotspotId, Hotspot as HotspotType } from './types';

interface HotspotProps extends Omit<HotspotType, 'cameraPosition'> {
  onClick: (id: HotspotId) => void;
}

const labelStyles = {
  background: 'rgba(0, 0, 0, 0.8)',
  padding: '5px 10px',
  borderRadius: '5px',
  color: 'white',
  transform: 'scale(0.8)',
  pointerEvents: 'none' as const,
  width: 'max-content',
};

export function Hotspot({ position, name, onClick, id }: HotspotProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(false);
  };

  return (
    <group ref={groupRef} position={position}>
      <ModelInstance />
      {/* biome-ignore lint/a11y/noStaticElementInteractions: React Three Fiber meshes are not DOM elements. */}
      <mesh onPointerOver={handlePointerOver} onPointerOut={handlePointerOut} onClick={() => onClick(id)}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color={hovered ? '#0044ff' : '#ffffff'} transparent opacity={0.6} />
      </mesh>
      <Html position={[0, 0.5, 0]} center style={{ pointerEvents: 'none' }}>
        <div style={{ ...labelStyles, opacity: hovered ? 1 : 0, transition: 'opacity 0.2s' }}>{name}</div>
      </Html>
    </group>
  );
}

function ModelInstance() {
  const gltf = useLoader(GLTFLoader, '/assets/room/checkpoint/scene.gltf');
  const clonedScene = useMemo(() => gltf.scene.clone(), [gltf.scene]);
  const { actions } = useAnimations(gltf.animations, clonedScene);
  const action = actions['Take 001'];

  useEffect(() => {
    action?.reset().play();
    return () => {
      action?.stop();
    };
  }, [action]);

  return <primitive object={clonedScene} scale={3.5} />;
}
