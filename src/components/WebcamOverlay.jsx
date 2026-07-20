import { useEffect, useRef } from 'react';
import { DrawingUtils, HandLandmarker } from '@mediapipe/tasks-vision';

const LANDMARK_STYLE = { color: '#00ff88', lineWidth: 3 };
const CONNECTOR_STYLE = { color: '#00ff88', lineWidth: 2 };

/**
 * Picture-in-picture webcam preview with MediaPipe hand skeleton overlay.
 * Renders in the bottom-left corner for debug / reference while tracking.
 */
export function WebcamOverlay({
  videoRef,
  landmarksRef,
  handDetectedRef,
  visible = true,
}) {
  const canvasRef = useRef(null);
  const statusDotRef = useRef(null);
  const drawingUtilsRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    drawingUtilsRef.current = new DrawingUtils(ctx);

    let frameId;

    const render = () => {
      const video = videoRef.current;
      const overlayCanvas = canvasRef.current;
      const drawingUtils = drawingUtilsRef.current;

      if (video && overlayCanvas && video.videoWidth > 0) {
        if (
          overlayCanvas.width !== video.videoWidth ||
          overlayCanvas.height !== video.videoHeight
        ) {
          overlayCanvas.width = video.videoWidth;
          overlayCanvas.height = video.videoHeight;
        }

        ctx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);

        const landmarks = landmarksRef.current;
        if (landmarks?.length > 0 && drawingUtils) {
          for (const handLandmarks of landmarks) {
            drawingUtils.drawConnectors(
              handLandmarks,
              HandLandmarker.HAND_CONNECTIONS,
              CONNECTOR_STYLE,
            );
            drawingUtils.drawLandmarks(handLandmarks, LANDMARK_STYLE);
          }
        }
      }

      if (statusDotRef.current) {
        statusDotRef.current.classList.toggle(
          'webcam-overlay__status--active',
          handDetectedRef.current,
        );
      }

      frameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(frameId);
  }, [videoRef, landmarksRef, handDetectedRef]);

  return (
    <div
      className={`webcam-overlay${visible ? '' : ' webcam-overlay--hidden'}`}
    >
      <div className="webcam-overlay__header">
        <span ref={statusDotRef} className="webcam-overlay__status" />
        <span className="webcam-overlay__label">WEBCAM • MEDIAPIPE</span>
      </div>

      <div className="webcam-overlay__feed">
        <video
          ref={videoRef}
          className="webcam-overlay__video"
          playsInline
          muted
          autoPlay
        />
        <canvas ref={canvasRef} className="webcam-overlay__canvas" />
      </div>
    </div>
  );
}
