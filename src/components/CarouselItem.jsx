import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import {
  CENTER_SCALE,
  ITEM_HEIGHT,
  ITEM_PULSE_SCALE,
  ITEM_WIDTH,
  SIDE_OPACITY,
  SIDE_SCALE,
} from '../constants';
import { InteractionState } from '../gesture/interactionStates';
import { getFocusFactor, lerp } from '../utils/math';

/**
 * Single carousel item with focus highlighting, drag emphasis, and pulse animation.
 */
export function CarouselItem({
  index,
  itemCount,
  imageUrl,
  angle,
  radius,
  rotationRef,
  stateRef,
  itemPulseRef,
  activeIndexRef,
}) {
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const frameRef = useRef(null);

  const texture = useTexture(imageUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  const currentScale = useRef(SIDE_SCALE);
  const currentOpacity = useRef(SIDE_OPACITY);

  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const tempColor = useRef(new THREE.Color('#4f8cff'));

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return;

    const focus = getFocusFactor(index, rotationRef.current, itemCount);
    const isActive = activeIndexRef?.current === index;
    const isDragging = stateRef?.current === InteractionState.DRAGGING;
    const pulse = itemPulseRef?.current ?? 0;

    let targetScale = lerp(SIDE_SCALE, CENTER_SCALE, focus);
    if (isDragging && isActive) targetScale *= 1.08;
    if (isActive) targetScale += pulse * ITEM_PULSE_SCALE;

    const targetOpacity = lerp(SIDE_OPACITY, 1, focus);

    currentScale.current = lerp(currentScale.current, targetScale, 0.12);
    currentOpacity.current = lerp(currentOpacity.current, targetOpacity, 0.12);

    meshRef.current.scale.setScalar(currentScale.current, currentScale.current, 1);
    materialRef.current.opacity = currentOpacity.current;

    // Highlight active/centered item
    if (frameRef.current) {
      frameRef.current.visible = focus > 0.55 || isActive;
      frameRef.current.scale.setScalar(currentScale.current * 1.04, currentScale.current * 1.04, 1);
    }

   
  });

  return (
    <group position={[x, 0.5, z]} rotation={[0, angle, 0]}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <planeGeometry args={[ITEM_WIDTH, ITEM_HEIGHT]} />
        <meshStandardMaterial
          ref={materialRef}
          map={texture}
          transparent
          opacity={SIDE_OPACITY}
          metalness={0.05}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
