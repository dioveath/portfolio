import { Box } from '@chakra-ui/react';
import { PerspectiveCamera, Preload } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { useColorMode } from '../ui/color-mode';
import RaidenModel from './RaidenModel';

export default function HeroBox3D() {
  const [isHydrated, setIsHydrated] = useState(false);
  const { colorMode } = useColorMode();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) return null;

  return (
    <Box width="100%" height="100%" position="fixed" top="0%" right="0%" pointerEvents="none">
      <Canvas
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, logarithmicDepthBuffer: true }}
        style={{ pointerEvents: 'none' }}
      >
        {colorMode === 'light' && (
          <>
            <pointLight position={[10, 10, 10]} intensity={2} />
            <directionalLight position={[10, 10, 10]} intensity={2} />
            <directionalLight position={[0, 1, 2]} intensity={5} />
          </>
        )}

        {colorMode === 'dark' && (
          <>
            <ambientLight intensity={10} color="#555555" />
            <pointLight intensity={40} color="#ff0088" position={[2, 4, 2]} />
            <pointLight intensity={50} color="#00ffff" position={[-2, 4, -2]} />
            <spotLight intensity={45} color="#ff00ff" position={[0, 5, 0]} angle={0.3} penumbra={0.5} />
          </>
        )}

        <RaidenModel position={new THREE.Vector3(0, 0, 0)} />
        <Preload all />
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
