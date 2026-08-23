import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SkySphereProps {
  texturePath?: string;
  radius?: number;
  widthSegments?: number;
  heightSegments?: number;
}

export default function SkySphere({
  texturePath = '/assets/3d/sky.jpg',
  radius = 100,
  widthSegments = 60,
  heightSegments = 40,
}: SkySphereProps) {
  const texture = useLoader(THREE.TextureLoader, texturePath);
  const { camera } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.needsUpdate = true;
  }, [texture]);

  useFrame(() => {
    meshRef.current?.position.copy(camera.position);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, widthSegments, heightSegments]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}
