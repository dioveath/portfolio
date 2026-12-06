import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CameraPosition } from './types';

interface CameraControllerProps {
  targetPosition: CameraPosition;
  onTransitionComplete?: () => void;
}

const LERP_FACTOR = 0.05;
const DISTANCE_THRESHOLD = 0.1;

export const CameraController = ({ targetPosition, onTransitionComplete }: CameraControllerProps) => {
  const { camera } = useThree();
  const currentPos = useRef(camera.position.clone());
  const currentLookAt = useRef(new THREE.Vector3());
  const currentTarget = useRef(targetPosition);
  const isTransitioning = useRef(false);

  useEffect(() => {
    currentTarget.current = targetPosition;
    currentPos.current.copy(camera.position);
    isTransitioning.current = true;
  }, [targetPosition, camera]);

  useFrame(() => {
    if (!isTransitioning.current) return;

    const targetPos = new THREE.Vector3(...currentTarget.current.position);
    const targetLookAt = new THREE.Vector3(...currentTarget.current.lookAt);

    currentPos.current.lerp(targetPos, LERP_FACTOR);
    currentLookAt.current.lerp(targetLookAt, LERP_FACTOR);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);

    if (currentPos.current.distanceTo(targetPos) < DISTANCE_THRESHOLD) {
      isTransitioning.current = false;
      onTransitionComplete?.();
    }
  });

  return null;
};
