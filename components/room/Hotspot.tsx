import { Html, useAnimations } from '@react-three/drei';
import { type ThreeEvent, useLoader } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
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
  border: 0,
  font: 'inherit',
  transition: 'opacity 0.2s',
};

export function Hotspot({ position, name, onClick, id }: HotspotProps) {
  const [active, setActive] = useState(false);

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setActive(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setActive(false);
  };

  return (
    <group position={position}>
      <ModelInstance />
      {/* biome-ignore lint/a11y/noStaticElementInteractions: React Three Fiber meshes are not DOM elements. */}
      <mesh onPointerOver={handlePointerOver} onPointerOut={handlePointerOut} onClick={() => onClick(id)}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color={active ? '#0044ff' : '#ffffff'} transparent opacity={0.6} />
      </mesh>
      <Html position={[0, 0.5, 0]} center style={{ pointerEvents: 'none' }}>
        <button
          type="button"
          onClick={() => onClick(id)}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
          style={{ ...labelStyles, opacity: active ? 1 : 0 }}
        >
          {name}
        </button>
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
