import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { CarouselController } from './components/CarouselController';
import { CursorController } from './components/CursorController';

/**
 * Three.js scene with carousel, hand cursor, lighting, and environment.
 */
export function Scene({ gestureRefs, interaction }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 7.5], fov: 45 }}
      gl={{ antialias: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 8, 6]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 2, -4]} intensity={0.35} color="#88aaff" />
      <Environment preset="city" />

      <Suspense fallback={null}>
        <CarouselController gestureRefs={gestureRefs} interaction={interaction} />
      </Suspense>

      <CursorController gestureRefs={gestureRefs} interaction={interaction} />

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.45}
        scale={12}
        blur={2.5}
        far={5}
      />
    </Canvas>
  );
}

/**
 * Syncs React panel state with InteractionManager panel ref.
 */
export function useDetailsPanel(interaction) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const isOpenRef = useRef(false);
  isOpenRef.current = isOpen;

  useEffect(() => {
    let frameId;

    const sync = () => {
      if (interaction.panelOpenRef.current && !isOpenRef.current) {
        setActiveItemIndex(interaction.activeIndexRef.current);
        setIsOpen(true);
      } else if (!interaction.panelOpenRef.current && isOpenRef.current) {
        setIsOpen(false);
      }
      frameId = requestAnimationFrame(sync);
    };

    sync();
    return () => cancelAnimationFrame(frameId);
  }, [interaction]);

  const closePanel = () => {
    interaction.closePanel();
    setIsOpen(false);
  };

  return { isOpen, activeItemIndex, closePanel };
}
