import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import NesEmulator from './NesEmulator';

const CRT_VERTEX_SHADER = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CRT_FRAGMENT_SHADER = `
  uniform sampler2D tDiffuse;
  uniform vec2 resolution;
  varying vec2 vUv;

  void main() {
    vec2 curve = (vUv - 0.5) * vec2(1.1, 1.3);
    vec2 screenUv = 0.5 + curve * (1.0 - 0.1 * length(curve));
    float scanline = sin(screenUv.y * resolution.y * 1.5) * 0.1;
    float red = texture2D(tDiffuse, screenUv + vec2(0.002, 0.0)).r;
    float green = texture2D(tDiffuse, screenUv).g;
    float blue = texture2D(tDiffuse, screenUv - vec2(0.002, 0.0)).b;
    float vignette = 1.0 - smoothstep(0.2, 0.8, length(screenUv - 0.5));
    gl_FragColor = vec4((vec3(red, green, blue) + scanline) * vignette, 1.0);
  }
`;

interface NesEmulatorScreenProps {
  romUrl: string;
  position: THREE.Vector3;
}

export function NesEmulatorScreen({ romUrl, position }: NesEmulatorScreenProps) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const canvasTexture = useMemo(() => {
    if (!canvas) return null;

    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.minFilter = THREE.LinearFilter;
    nextTexture.magFilter = THREE.LinearFilter;
    nextTexture.anisotropy = 0;
    nextTexture.generateMipmaps = false;
    return nextTexture;
  }, [canvas]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          tDiffuse: { value: null },
          resolution: { value: new THREE.Vector2(256, 240) },
        },
        vertexShader: CRT_VERTEX_SHADER,
        fragmentShader: CRT_FRAGMENT_SHADER,
      }),
    [],
  );

  useEffect(() => {
    material.uniforms.tDiffuse.value = canvasTexture;
    return () => canvasTexture?.dispose();
  }, [canvasTexture, material]);

  useEffect(() => () => material.dispose(), [material]);

  useFrame(() => {
    if (canvasTexture) canvasTexture.needsUpdate = true;
  });

  return (
    <>
      <Html prepend>
        <NesEmulator romUrl={romUrl} onCanvasReady={setCanvas} onError={setError} />
      </Html>

      <mesh position={position}>
        <planeGeometry args={[2, 1.5]} />
        {canvasTexture ? (
          <primitive object={material} attach="material" />
        ) : (
          <meshBasicMaterial color={error ? '#240000' : '#000000'} />
        )}
      </mesh>

      {!canvasTexture && (
        <Html position={position} center style={{ pointerEvents: 'none', textAlign: 'center' }}>
          <div
            title={error?.message}
            style={{
              width: '12rem',
              color: error ? '#ff6b6b' : '#ffffff',
              fontFamily: 'NesFont, monospace',
              fontSize: '0.65rem',
              lineHeight: 1.6,
              textShadow: '0 1px 2px #000000',
            }}
          >
            {error ? 'NES unavailable' : 'Loading NES...'}
          </div>
        </Html>
      )}
    </>
  );
}
