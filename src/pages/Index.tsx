import React, { useState } from 'react';
import { motion } from 'framer-motion';
import EyeExplorer from '../components/EyeExplorer';
import GestureDetector from '../components/GestureDetector';
import HolographicHUD from '../components/HolographicHUD';
import heroEye from '../assets/hero-eye.jpg';

const Index = () => {
  const [hudVisible, setHudVisible] = useState(false);
  const [currentMode, setCurrentMode] = useState<'explore' | 'slice' | 'zoom' | 'analyze'>('explore');
  const [eyePartInfo, setEyePartInfo] = useState<any>(null);
  const [currentGesture, setCurrentGesture] = useState<any>(null);

  const handleGestureDetected = (gesture: any) => {
    console.log('Gesture detected:', gesture);
    setCurrentGesture(gesture);
    
    if (gesture.type !== 'idle') {
      setHudVisible(true);
      setCurrentMode(gesture.type);
      
      // Simulate eye part selection for analyze gesture
      if (gesture.type === 'slice') {
        setEyePartInfo({
          name: 'Cross Section View',
          function: 'Revealing internal eye structure',
          details: [
            'Cornea: Protective transparent layer',
            'Aqueous humor: Clear fluid behind cornea',
            'Iris: Controls pupil diameter',
            'Lens: Adjustable focusing element',
            'Vitreous body: Gel-like substance',
            'Retina: Light-sensitive nerve tissue'
          ]
        });
      }
    } else {
      setTimeout(() => {
        setHudVisible(false);
        setCurrentGesture(null);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-background particle-grid overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center">
        {/* Background Eye Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroEye} 
            alt="Human Eye" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 gradient-holographic opacity-20" />
        </div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 text-center mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-neon mb-4 tracking-wider">
            EYE
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-1 bg-gradient-neon mx-auto mb-4"
            style={{ width: '200px' }}
          />
          <h2 className="text-2xl md:text-4xl font-light text-purple-glow mb-8">
            HOLOGRAPHIC EXPLORER
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto px-4"
          >
            Explore the human eye in stunning 3D detail with gesture controls.
            <br />
            Slice, zoom, and discover microscopic anatomy like never before.
          </motion.p>
        </motion.div>

        {/* Start Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="relative z-10 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg holographic-glow hover:bg-primary/90 transition-all"
        >
          Begin Exploration
        </motion.button>

        {/* Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full holographic-glow"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-1/3 right-1/4 w-3 h-3 bg-secondary rounded-full purple-glow"
        />
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, 3, 0]
          }}
          transition={{ 
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-accent rounded-full green-glow"
        />
      </section>

      {/* Explorer Section */}
      <section id="explorer" className="min-h-screen py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neon mb-4">
              Interactive 3D Explorer
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Use gesture controls or mouse interaction to explore every layer of the human eye
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Gesture Detector */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <h3 className="text-xl font-semibold text-purple-glow mb-4">Gesture Control</h3>
              <GestureDetector onGestureDetected={handleGestureDetected} />
            </motion.div>

            {/* Main Eye Explorer */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-3 h-[600px] glass rounded-2xl overflow-hidden"
            >
              <EyeExplorer 
                className="w-full h-full" 
                gestureData={currentGesture}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-neon mb-2">Microscopic Detail</h3>
              <p className="text-muted-foreground text-sm">
                Zoom from macro to cellular level and explore individual photoreceptors
              </p>
            </div>

            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">✂️</div>
              <h3 className="text-xl font-semibold text-purple-glow mb-2">Advanced Slicing</h3>
              <p className="text-muted-foreground text-sm">
                Cut through eye layers to reveal internal anatomy and tissue structure
              </p>
            </div>

            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">👋</div>
              <h3 className="text-xl font-semibold text-green-glow mb-2">Gesture Control</h3>
              <p className="text-muted-foreground text-sm">
                Natural hand gestures for intuitive navigation and interaction
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HUD Overlay */}
      <HolographicHUD 
        isVisible={hudVisible}
        currentMode={currentMode}
        eyePartInfo={eyePartInfo}
      />
    </div>
  );
};

export default Index;
