import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Environment, useTexture } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface GestureData {
  type: 'zoom' | 'rotate' | 'slice' | 'idle';
  intensity: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

interface EyeModelProps {
  isSliced: boolean;
  slicePosition: number;
  selectedPart: string | null;
  gestureData: GestureData | null;
}

// Realistic Eye Component
const RealisticEye: React.FC<{ gestureData: GestureData | null }> = ({ gestureData }) => {
  const eyeRef = useRef<THREE.Group>(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(1);

  useFrame((state, delta) => {
    if (eyeRef.current && gestureData) {
      // Handle gesture-based rotation
      if (gestureData.type === 'rotate' && gestureData.direction) {
        const rotationSpeed = gestureData.intensity * 2;
        if (gestureData.direction === 'left') {
          rotationRef.current.y -= delta * rotationSpeed;
        } else if (gestureData.direction === 'right') {
          rotationRef.current.y += delta * rotationSpeed;
        } else if (gestureData.direction === 'up') {
          rotationRef.current.x -= delta * rotationSpeed;
        } else if (gestureData.direction === 'down') {
          rotationRef.current.x += delta * rotationSpeed;
        }
        eyeRef.current.rotation.y = rotationRef.current.y;
        eyeRef.current.rotation.x = rotationRef.current.x;
      }
      
      // Handle gesture-based zoom
      if (gestureData.type === 'zoom' && gestureData.direction) {
        const zoomSpeed = gestureData.intensity * 0.02;
        if (gestureData.direction === 'up') {
          zoomRef.current = Math.min(zoomRef.current + zoomSpeed, 3);
        } else if (gestureData.direction === 'down') {
          zoomRef.current = Math.max(zoomRef.current - zoomSpeed, 0.5);
        }
        eyeRef.current.scale.setScalar(zoomRef.current);
      }
    }
  });

  return (
    <group ref={eyeRef}>
      {/* Sclera (White of the eye) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshPhongMaterial 
          color="#f8f8f8"
          shininess={5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Cornea (Clear front layer) */}
      <mesh position={[0, 0, 1.1]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          transmission={0.9}
          roughness={0}
          metalness={0}
          ior={1.376}
        />
      </mesh>

      {/* Iris (Colored part) */}
      <mesh position={[0, 0, 1.05]}>
        <ringGeometry args={[0.15, 0.35, 64]} />
        <meshPhongMaterial 
          color="#2E8B57"
          shininess={10}
        />
      </mesh>

      {/* Pupil (Black center) */}
      <mesh position={[0, 0, 1.06]}>
        <circleGeometry args={[0.15, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Lens (Inside the eye) */}
      <mesh position={[0, 0, 0.3]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshPhysicalMaterial
          color="#f0f0f0"
          transparent
          opacity={0.3}
          transmission={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Retina (Back layer) */}
      <mesh position={[0, 0, -0.8]}>
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshPhongMaterial 
          color="#FF6B6B"
          transparent
          opacity={0.4}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Blood vessels on retina */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[
          Math.cos(i * Math.PI / 4) * 0.3,
          Math.sin(i * Math.PI / 4) * 0.3,
          -0.75
        ]}>
          <cylinderGeometry args={[0.01, 0.01, 0.6]} />
          <meshBasicMaterial color="#8B0000" />
        </mesh>
      ))}

      {/* Optic nerve */}
      <mesh position={[0.3, 0, -0.8]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5]} />
        <meshPhongMaterial color="#FFD700" />
      </mesh>
    </group>
  );
};

const EyeModel: React.FC<EyeModelProps> = ({ isSliced, slicePosition, selectedPart, gestureData }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  const eyeParts = [
    { name: 'Cornea', position: [0, 0, 1.2], color: '#ffffff', description: 'Clear protective outer layer' },
    { name: 'Iris', position: [0, 0, 1], color: '#2E8B57', description: 'Controls light entering the eye' },
    { name: 'Pupil', position: [0, 0, 1.1], color: '#000000', description: 'Opening that allows light in' },
    { name: 'Lens', position: [0, 0, 0.5], color: '#f0f0f0', description: 'Focuses light onto retina' },
    { name: 'Retina', position: [0, 0, -0.8], color: '#FF6B6B', description: 'Light-sensitive tissue' },
    { name: 'Sclera', position: [0, 0, 0], color: '#f8f8f8', description: 'White protective outer layer' },
    { name: 'Optic Nerve', position: [0.3, 0, -0.8], color: '#FFD700', description: 'Transmits signals to brain' },
  ];

  return (
    <group>
      <RealisticEye gestureData={gestureData} />
      
      {/* Interactive labels */}
      {eyeParts.map((part, index) => (
        <group key={part.name}>
          {(hovered === part.name || selectedPart === part.name) && (
            <Html position={[part.position[0] + 1.5, part.position[1] + 1, part.position[2]]}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass neon-border p-3 rounded-lg max-w-xs"
              >
                <h3 className="text-neon font-bold text-sm mb-1">{part.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {part.description}
                </p>
              </motion.div>
            </Html>
          )}
        </group>
      ))}

      {/* Slicing plane */}
      {isSliced && (
        <mesh position={[0, 0, slicePosition]} rotation={[0, 0, 0]}>
          <planeGeometry args={[3, 3]} />
          <meshBasicMaterial 
            color="#00ffff" 
            transparent 
            opacity={0.2} 
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};

interface EyeExplorerProps {
  className?: string;
  gestureData?: GestureData | null;
}

const EyeExplorer: React.FC<EyeExplorerProps> = ({ className = "", gestureData = null }) => {
  const [isSliced, setIsSliced] = useState(false);
  const [slicePosition, setSlicePosition] = useState(0);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Handle slicing based on gesture
  useEffect(() => {
    if (gestureData?.type === 'slice') {
      setIsSliced(true);
      setSlicePosition(gestureData.intensity * 2 - 1); // Convert to -1 to 1 range
    }
  }, [gestureData]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
        
        <EyeModel 
          isSliced={isSliced}
          slicePosition={slicePosition}
          selectedPart={selectedPart}
          gestureData={gestureData}
        />
        
        <OrbitControls
          enableZoom={!gestureData || gestureData.type !== 'zoom'}
          enablePan={false}
          enableRotate={!gestureData || gestureData.type !== 'rotate'}
          maxDistance={8}
          minDistance={2}
        />
        
        <Environment preset="city" />
      </Canvas>

      {/* Control Panel */}
      <div className="absolute top-4 left-4 glass p-4 rounded-xl space-y-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsSliced(!isSliced)}
          className={`w-full px-4 py-2 rounded-lg transition-all ${
            isSliced 
              ? 'bg-primary text-primary-foreground holographic-glow' 
              : 'bg-muted text-muted-foreground hover:bg-primary/20'
          }`}
        >
          {isSliced ? 'Hide Slice' : 'Slice Eye'}
        </motion.button>

        {isSliced && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-2"
          >
            <label className="text-xs text-muted-foreground">Slice Position</label>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={slicePosition}
              onChange={(e) => setSlicePosition(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </motion.div>
        )}

        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">Zoom Level</label>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={zoomLevel}
            onChange={(e) => setZoomLevel(Number(e.target.value))}
            className="w-full accent-secondary"
          />
        </div>
      </div>

      {/* Real-time Gesture Status */}
      {gestureData && gestureData.type !== 'idle' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 glass p-4 rounded-xl"
        >
          <h3 className="text-neon font-semibold mb-2">Active Gesture</h3>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm capitalize">
              {gestureData.type} {gestureData.direction}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${gestureData.intensity * 100}%` }}
            />
          </div>
        </motion.div>
      )}

      {/* Instructions */}
      <div className="absolute bottom-4 right-4 glass p-4 rounded-xl max-w-xs">
        <h3 className="text-neon font-semibold mb-2">Gesture Controls</h3>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• ✋ Open palm up/down → Zoom in/out</li>
          <li>• 👈 Swipe left/right → Rotate horizontal</li>
          <li>• 👆 Swipe up/down → Rotate vertical</li>
          <li>• ✂️ Two fingers → Slice through eye</li>
          <li>• 👊 Closed fist → Reset to idle</li>
        </ul>
      </div>
    </div>
  );
};

export default EyeExplorer;