import { Html } from '@react-three/drei/webgpu';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { length, sin, smoothstep, texture, uv, vec2, vec3, vec4 } from 'three/tsl';
import { MeshBasicNodeMaterial } from 'three/webgpu';
import NesEmulator from './NesEmulator';

interface NesEmulatorScreenProps {
  romUrl: string;
  position: THREE.Vector3;
}

export function NesEmulatorScreen({ romUrl, position }: NesEmulatorScreenProps) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const canvasTexture = useMemo(() => {
    if (!canvas) return null;

    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.minFilter = THREE.LinearFilter;
    nextTexture.magFilter = THREE.LinearFilter;
    nextTexture.anisotropy = 0;
    nextTexture.generateMipmaps = false;
    return nextTexture;
  }, [canvas]);
  const material = useMemo(() => {
    if (!canvasTexture) return null;

    const curve = uv().sub(0.5).mul(vec2(1.1, 1.3));
    const coordinates = vec2(0.5).add(curve.mul(length(curve).mul(0.1).oneMinus()));
    const scanline = sin(coordinates.y.mul(360)).mul(0.1);
    const red = texture(canvasTexture, coordinates.add(vec2(0.002, 0))).r;
    const green = texture(canvasTexture, coordinates).g;
    const blue = texture(canvasTexture, coordinates.sub(vec2(0.002, 0))).b;
    const vignette = smoothstep(0.2, 0.8, length(coordinates.sub(0.5))).oneMinus();
    const nextMaterial = new MeshBasicNodeMaterial();
    nextMaterial.colorNode = vec4(vec3(red, green, blue).add(scanline).mul(vignette), 1);
    return nextMaterial;
  }, [canvasTexture]);

  useEffect(
    () => () => {
      material?.dispose();
      canvasTexture?.dispose();
    },
    [canvasTexture, material],
  );

  useFrame(() => {
    if (canvasTexture) canvasTexture.needsUpdate = true;
  });

  return (
    <>
      <Html prepend>
        <NesEmulator romUrl={romUrl} canvasId="nes-canvas" onCanvasReady={setCanvas} />
      </Html>

      <mesh position={position}>
        <planeGeometry args={[2, 1.5]} />
        {material && <primitive object={material} attach="material" />}
      </mesh>
    </>
  );
}
