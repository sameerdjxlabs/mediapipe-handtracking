import { useEffect, useMemo, useRef, useState } from 'react';
import { createGestureManager } from '../gesture/GestureManager';
import { createHandLandmarker } from '../utils/mediapipe';

/**
 * Webcam + MediaPipe loop wired to GestureManager.
 * All per-frame tracking lives in refs — never React state.
 */
export function useGestureTracking() {
  const videoRef = useRef(null);
  const gestureManager = useMemo(() => createGestureManager(), []);

  const handLandmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);

  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const landmarker = await createHandLandmarker();
        if (cancelled) {
          landmarker.close();
          return;
        }
        handLandmarkerRef.current = landmarker;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          landmarker.close();
          return;
        }
        streamRef.current = stream;

        const video = videoRef.current;
        if (!video) throw new Error('Video element is not available.');

        video.srcObject = stream;
        await video.play();
        setStatus('ready');

        const detect = () => {
          if (cancelled || !handLandmarkerRef.current || !videoRef.current) return;

          const currentVideo = videoRef.current;

          if (
            currentVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
            currentVideo.currentTime !== lastVideoTimeRef.current
          ) {
            lastVideoTimeRef.current = currentVideo.currentTime;

            const results = handLandmarkerRef.current.detectForVideo(
              currentVideo,
              performance.now(),
            );

            gestureManager.processDetection(results);
          }

          animationFrameRef.current = requestAnimationFrame(detect);
        };

        detect();
      } catch (err) {
        if (cancelled) return;

        let message = 'Failed to initialize hand tracking.';

        if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
          message = 'Camera permission denied. Please allow camera access and reload the page.';
        } else if (
          err?.message?.toLowerCase().includes('model') ||
          err?.message?.toLowerCase().includes('fetch') ||
          err?.message?.toLowerCase().includes('404')
        ) {
          message = 'Failed to load the hand tracking model. Ensure /public/models/hand_landmarker.task exists.';
        } else if (err?.message) {
          message = err.message;
        }

        setError(message);
        setStatus('error');
      }
    }

    init();

    return () => {
      cancelled = true;
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (handLandmarkerRef.current) {
        handLandmarkerRef.current.close();
        handLandmarkerRef.current = null;
      }
    };
  }, [gestureManager]);

  return {
    videoRef,
    gestureRefs: gestureManager.refs,
    status,
    error,
  };
}
