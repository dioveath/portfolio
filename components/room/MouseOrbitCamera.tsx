import { PerspectiveCamera } from '@react-three/drei/webgpu';
import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import type * as THREE from 'three';

interface MouseOrbitCameraProps {
  basePosition: THREE.Vector3;
  positionOffsetFactor: number;
  hoveringEffect: boolean;
}

export function MouseOrbitCamera({ basePosition, positionOffsetFactor, hoveringEffect }: MouseOrbitCameraProps) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!cameraRef.current || !hoveringEffect) return;

    const offsetX = mouse.x * positionOffsetFactor;
    const offsetY = mouse.y * positionOffsetFactor;

    cameraRef.current.position.set(basePosition.x + offsetX, basePosition.y + offsetY, basePosition.z);
    cameraRef.current.lookAt(0, 0, 0);
  });

  return (
    <PerspectiveCamera ref={cameraRef} makeDefault position={basePosition.toArray()} fov={50} near={1} far={1000} />
  );
}
