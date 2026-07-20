import { useMemo } from 'react';
import { createInteractionManager } from '../gesture/InteractionManager';

/** Creates a stable InteractionManager instance for the carousel. */
export function useInteractionManager() {
  return useMemo(() => createInteractionManager(), []);
}
