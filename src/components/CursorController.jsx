import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  CURSOR_COLOR_PINCH,
  CURSOR_COLOR_READY,
} from '../constants';
import { InteractionState } from '../gesture/interactionStates';
import { lerp } from '../utils/math';

const tempColor = new THREE.Color();

/**
 * 3D cursor that follows the index finger while the hand is visible.
 * Changes color and scale while pinching (grab indicator).
 */
export function CursorController({ gestureRefs, interaction }) {
  const meshRef = useRef(null);
  const ringRef = useRef(null);
  const materialRef = useRef(null);
  const ringMaterialRef = useRef(null);
  const { viewport } = useThree();

  const currentScale = useRef(0);
  const targetPos = useRef(new THREE.Vector3());

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return;

    const { handVisible, isPinching, fingerX, fingerY } = gestureRefs;
    const state = interaction.stateRef.current;
    const showCursor =
      handVisible.current &&
      state !== InteractionState.DETAIL_PANEL_OPEN;

    const targetScale = showCursor ? (isPinching.current ? 1.15 : 1) : 0;
    currentScale.current = lerp(currentScale.current, targetScale, 0.18);
    meshRef.current.visible = currentScale.current > 0.05;
    meshRef.current.scale.setScalar(currentScale.current * 0.12);

    if (ringRef.current) {
      ringRef.current.visible = meshRef.current.visible;
      ringRef.current.scale.setScalar(currentScale.current * 0.2);
    }

    if (!showCursor) return;

    // Map normalized finger coords to viewport space in front of camera.
    const x = (fingerX.current - 0.5) * viewport.width;
    const y = (0.5 - fingerY.current) * viewport.height;
    targetPos.current.set(x, y, 2);
    meshRef.current.position.lerp(targetPos.current, 0.35);
    if (ringRef.current) {
      ringRef.current.position.copy(meshRef.current.position);
    }

    tempColor.set(isPinching.current ? CURSOR_COLOR_PINCH : CURSOR_COLOR_READY);
    materialRef.current.color.lerp(tempColor, 0.2);
    materialRef.current.emissive.copy(tempColor).multiplyScalar(isPinching.current ? 0.6 : 0.25);

    if (ringMaterialRef.current) {
      ringMaterialRef.current.opacity = isPinching.current ? 0.85 : 0.45;
    }
  });

  return (
    <group visible={false}>
      <mesh ref={meshRef} visible={false}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial
          ref={materialRef}
          color={CURSOR_COLOR_READY}
          emissive={CURSOR_COLOR_READY}
          emissiveIntensity={0.25}
          metalness={0.2}
          roughness={0.3}
        />
      </mesh>
      <mesh ref={ringRef} visible={false}>
        <ringGeometry args={[0.9, 1.1, 32]} />
        <meshBasicMaterial
          ref={ringMaterialRef}
          color={CURSOR_COLOR_PINCH}
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
