import { Box, useMediaQuery } from '@chakra-ui/react';
import { Environment, Lightformer, PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useColorMode } from '../ui/color-mode';
import RaidenModel from './RaidenModel';

const RED_400 = '#f87171';
const RED_500 = '#ef4444';
const RED_600 = '#dc2626';
const COOL = '#38bdf8';

const LIGHT_RIGS = {
  light: {
    sky: { color: '#e0f2fe', ground: '#e7e5e4', intensity: 1.2 },
    lights: [
      { color: '#fff4e6', intensity: 2.2, position: [2, 4, 3] },
      { color: RED_400, intensity: 3, position: [-2.5, 2.5, -3] },
      { color: RED_500, intensity: 2, position: [2.5, 2, -3] },
    ],
    panels: [
      { color: '#ffffff', intensity: 1.5, position: [0, 6, 0], scale: [10, 10, 1] },
      { color: '#ffffff', intensity: 0.8, position: [-5, 2, 4], scale: [6, 4, 1] },
      { color: '#ffedd5', intensity: 0.8, position: [5, 1, 1], scale: [3, 5, 1] },
      { color: RED_400, intensity: 2, position: [-4, 1.5, -4], scale: [1.5, 6, 1] },
    ],
    environmentIntensity: 1,
  },
  dark: {
    sky: { color: '#1e293b', ground: '#0a0a0a', intensity: 0.6 },
    lights: [
      { color: '#e2e8f0', intensity: 1.5, position: [-2, 3, 3] },
      { color: RED_500, intensity: 6, position: [2.5, 2.5, -3] },
      { color: RED_600, intensity: 4, position: [-2.5, 2, -3] },
      { color: COOL, intensity: 0.8, position: [3, 0.5, 1] },
    ],
    panels: [
      { color: '#ffffff', intensity: 0.6, position: [0, 6, 0], scale: [6, 6, 1] },
      { color: RED_500, intensity: 6, position: [4, 1.5, -4], scale: [1.2, 6, 1] },
      { color: RED_600, intensity: 4, position: [-4, 1.5, -4], scale: [1.2, 6, 1] },
      { color: COOL, intensity: 2, position: [-5, 1, 2], scale: [1, 5, 1] },
      { color: '#ffffff', intensity: 0.6, position: [0, 1.5, 6], scale: [4, 2, 1] },
    ],
    environmentIntensity: 0.8,
  },
} as const;

function HeroLighting({ rig }: { rig: (typeof LIGHT_RIGS)[keyof typeof LIGHT_RIGS] }) {
  return (
    <>
      <hemisphereLight color={rig.sky.color} groundColor={rig.sky.ground} intensity={rig.sky.intensity} />
      {rig.lights.map((light) => (
        <directionalLight key={light.position.join()} {...light} />
      ))}
      <Environment resolution={256} environmentIntensity={rig.environmentIntensity}>
        {rig.panels.map((panel) => (
          <Lightformer key={panel.position.join()} form="rect" {...panel} />
        ))}
      </Environment>
    </>
  );
}

export default function HeroBox3D() {
  const [isDesktop] = useMediaQuery(['(min-width: 1024px)'], { ssr: false });
  const { colorMode } = useColorMode();

  if (!isDesktop) return null;

  return (
    <Box position="fixed" inset={0} zIndex={1} pointerEvents="none" contain="paint">
      <Canvas
        dpr={1}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        style={{ pointerEvents: 'none' }}
      >
        <HeroLighting key={colorMode} rig={LIGHT_RIGS[colorMode]} />

        <RaidenModel position={new THREE.Vector3(0, 0, 0)} />
        <PerspectiveCamera
          makeDefault
          position={[1, 1.5, 2]}
          fov={30}
          near={0.5}
          far={100}
          rotation={[0, Math.PI / 4, 0]}
        />
      </Canvas>
    </Box>
  );
}
