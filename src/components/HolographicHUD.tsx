import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HUDProps {
  isVisible: boolean;
  currentMode: 'explore' | 'slice' | 'zoom' | 'analyze';
  eyePartInfo?: {
    name: string;
    function: string;
    details: string[];
  };
  className?: string;
}

const HolographicHUD: React.FC<HUDProps> = ({ 
  isVisible, 
  currentMode, 
  eyePartInfo, 
  className = "" 
}) => {
  const modeColors = {
    explore: 'text-neon',
    slice: 'text-purple-glow',
    zoom: 'text-green-glow',
    analyze: 'text-neon'
  };

  const modeIcons = {
    explore: '👁️',
    slice: '✂️',
    zoom: '🔍',
    analyze: '🧬'
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 pointer-events-none ${className}`}
        >
          {/* Top Status Bar */}
          <motion.div
            initial={{ y: -50 }}
            animate={{ y: 0 }}
            className="absolute top-4 left-1/2 transform -translate-x-1/2 glass p-4 rounded-xl pointer-events-auto"
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{modeIcons[currentMode]}</span>
                <span className={`font-bold ${modeColors[currentMode]} uppercase tracking-wider`}>
                  {currentMode} Mode
                </span>
              </div>
              
              <div className="h-6 w-px bg-border" />
              
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </motion.div>

          {/* Eye Part Information Panel */}
          <AnimatePresence>
            {eyePartInfo && (
              <motion.div
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 glass p-6 rounded-xl max-w-sm pointer-events-auto"
              >
                <h3 className="text-neon text-xl font-bold mb-2">{eyePartInfo.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{eyePartInfo.function}</p>
                
                <div className="space-y-2">
                  {eyePartInfo.details.map((detail, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-2"
                    >
                      <div className="w-1 h-1 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-xs text-foreground">{detail}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Microscopic View Indicator */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span className="w-2 h-2 bg-green-glow rounded-full animate-pulse" />
                    <span>Microscopic detail available</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Control Hints */}
          <motion.div
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            className="absolute bottom-4 left-4 glass p-4 rounded-xl pointer-events-auto"
          >
            <h4 className="text-neon text-sm font-semibold mb-2">Active Controls</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="text-primary">↕️</span>
                <span>Zoom In/Out</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-secondary">↔️</span>
                <span>Rotate</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-accent">✂️</span>
                <span>Slice</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-primary">🔄</span>
                <span>360° View</span>
              </div>
            </div>
          </motion.div>

          {/* Holographic Grid Overlay */}
          <div className="absolute inset-0 particle-grid opacity-20 pointer-events-none" />
          
          {/* Corner Decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary neon-border rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-secondary neon-border rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent neon-border rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary neon-border rounded-br-lg" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HolographicHUD;