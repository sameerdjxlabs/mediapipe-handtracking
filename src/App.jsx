import { Scene, useDetailsPanel } from './Scene';
import { DetailsPanel } from './components/DetailsPanel';
import { WebcamOverlay } from './components/WebcamOverlay';
import { useGestureTracking } from './hooks/useGestureTracking';
import { useInteractionManager } from './hooks/useInteractionManager';
import './App.css';

/**
 * Root application — gesture state machine + 3D carousel + details panel.
 */
export default function App() {
  const { videoRef, gestureRefs, status, error } = useGestureTracking();
  const interaction = useInteractionManager();
  const { isOpen, activeItemIndex, closePanel } = useDetailsPanel(interaction);

  return (
    <div className="app">
      {(status === 'loading' || status === 'ready') && (
        <WebcamOverlay
          videoRef={videoRef}
          landmarksRef={gestureRefs.landmarks}
          handDetectedRef={gestureRefs.handVisible}
          visible={status === 'ready'}
        />
      )}

      {status === 'loading' && (
        <div className="overlay" role="status">
          <p>Loading hand tracker and camera…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="overlay overlay--error" role="alert">
          <h1>Unable to start</h1>
          <p>{error}</p>
        </div>
      )}

      {status === 'ready' && (
        <>
          <Scene gestureRefs={gestureRefs} interaction={interaction} />
          <DetailsPanel
            isOpen={isOpen}
            activeItemIndex={activeItemIndex}
            onClose={closePanel}
          />
          <div className="hud">
            <p>Pinch &amp; drag to spin • Double-pinch to open/close details</p>
          </div>
        </>
      )}
    </div>
  );
}
