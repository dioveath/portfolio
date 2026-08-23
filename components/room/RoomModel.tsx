import { useLoader } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export function RoomModel() {
  const gltf = useLoader(GLTFLoader, '/assets/room/scene.gltf');
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    gltf.scene.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
  }, [gltf.scene]);

  return (
    <group ref={group}>
      <primitive object={gltf.scene} scale={1} position={[0, 0, 0]} castShadow receiveShadow />
    </group>
  );
}
