import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GestureData {
  type: 'zoom' | 'rotate' | 'slice' | 'idle';
  intensity: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

interface GestureDetectorProps {
  onGestureDetected: (gesture: GestureData) => void;
  className?: string;
}

const GestureDetector: React.FC<GestureDetectorProps> = ({ onGestureDetected, className = "" }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<GestureData>({ type: 'idle', intensity: 0 });
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsActive(true);
        setError(null);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Camera access denied or not available');
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
  }, []);

  // Simulate gesture detection (in real implementation, use MediaPipe)
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      // Simulate random gestures for demo
      const gestures: GestureData[] = [
        { type: 'zoom', intensity: Math.random(), direction: Math.random() > 0.5 ? 'up' : 'down' },
        { type: 'rotate', intensity: Math.random(), direction: Math.random() > 0.5 ? 'left' : 'right' },
        { type: 'slice', intensity: Math.random() },
        { type: 'idle', intensity: 0 },
      ];
      
      const randomGesture = gestures[Math.floor(Math.random() * gestures.length)];
      setCurrentGesture(randomGesture);
      onGestureDetected(randomGesture);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive, onGestureDetected]);

  const gestureIcons = {
    zoom: '🔍',
    rotate: '🔄',
    slice: '✂️',
    idle: '✋'
  };

  return (
    <div className={`relative ${className}`}>
      {/* Camera Feed */}
      <div className="relative w-48 h-36 glass rounded-xl overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          muted
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        />
        
        {!isActive && (
          <div className="absolute inset-0 bg-muted/50 flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startCamera}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg holographic-glow"
            >
              Start Camera
            </motion.button>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 bg-destructive/20 flex items-center justify-center p-2">
            <p className="text-xs text-center text-destructive-foreground">{error}</p>
          </div>
        )}
      </div>

      {/* Gesture Status */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-2 glass p-2 rounded-lg text-center"
          >
            <div className="text-2xl mb-1">
              {gestureIcons[currentGesture.type]}
            </div>
            <div className="text-xs text-muted-foreground capitalize">
              {currentGesture.type}
              {currentGesture.direction && ` ${currentGesture.direction}`}
            </div>
            <div className="w-full bg-muted rounded-full h-1 mt-2">
              <div
                className="bg-primary h-1 rounded-full transition-all duration-300"
                style={{ width: `${currentGesture.intensity * 100}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      {isActive && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={stopCamera}
          className="mt-2 w-full px-3 py-1 bg-destructive text-destructive-foreground rounded-lg text-xs"
        >
          Stop Camera
        </motion.button>
      )}
    </div>
  );
};

export default GestureDetector;