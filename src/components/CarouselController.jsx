import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  CAROUSEL_IMAGES,
  CAROUSEL_RADIUS,
  ITEM_COUNT,
} from '../constants';
import { getItemAngle } from '../utils/math';
import { CarouselItem } from './CarouselItem';

/**
 * CarouselController — renders carousel items and runs InteractionManager physics.
 */
export function CarouselController({ gestureRefs, interaction }) {
  const groupRef = useRef(null);
  const itemAngle = getItemAngle(ITEM_COUNT);

  useFrame(() => {
    if (!groupRef.current) return;
    interaction.update(gestureRefs);
    groupRef.current.rotation.y = interaction.rotationRef.current;
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: ITEM_COUNT }, (_, index) => (
        <CarouselItem
          key={index}
          index={index}
          itemCount={ITEM_COUNT}
          imageUrl={CAROUSEL_IMAGES[index % CAROUSEL_IMAGES.length]}
          angle={index * itemAngle}
          radius={CAROUSEL_RADIUS}
          rotationRef={interaction.rotationRef}
          stateRef={interaction.stateRef}
          itemPulseRef={interaction.itemPulseRef}
          activeIndexRef={interaction.activeIndexRef}
        />
      ))}
    </group>
  );
}
