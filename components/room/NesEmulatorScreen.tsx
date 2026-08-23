import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { CRTEffectShader } from './CRTEffectShader';
import NesEmulator from './NesEmulator';

interface NesEmulatorScreenProps {
  romUrl: string;
  position: THREE.Vector3;
}

export function NesEmulatorScreen({ romUrl, position }: NesEmulatorScreenProps) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [canvasTexture, setCanvasTexture] = useState<THREE.CanvasTexture | null>(null);
  const shaderMaterial = useMemo(() => new THREE.ShaderMaterial(CRTEffectShader), []);

  useEffect(() => {
    if (!canvas) {
      setCanvasTexture(null);
      return;
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 0;
    texture.generateMipmaps = false;
    setCanvasTexture(texture);

    return () => texture.dispose();
  }, [canvas]);

  useEffect(() => () => shaderMaterial.dispose(), [shaderMaterial]);

  useFrame(({ clock }) => {
    if (!canvasTexture) return;
    canvasTexture.needsUpdate = true;
    shaderMaterial.uniforms.time.value = clock.elapsedTime;
    shaderMaterial.uniforms.tDiffuse.value = canvasTexture;
  });

  return (
    <>
      <Html prepend>
        <NesEmulator romUrl={romUrl} canvasId="nes-canvas" onCanvasReady={setCanvas} />
      </Html>

      <mesh position={position}>
        <planeGeometry args={[2, 1.5]} />
        {canvasTexture && <primitive object={shaderMaterial} attach="material" />}
      </mesh>
    </>
  );
}
