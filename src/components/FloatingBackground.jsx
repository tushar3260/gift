import React, { useMemo } from "react";
import { motion } from "framer-motion";

const FloatingBackground = () => {
  // Emojis list expanded for more variety
  const elements = ["🌸", "💖", "🦋", "✨", "🌷", "☁️", "🎀", "🍃", "💌", "💕"];
  const itemCount = 30; // Increased count for a denser, richer background

  // Pre-calculate random properties once to avoid jitter on re-renders and improve performance
  const items = useMemo(() => {
    return [...Array(itemCount)].map((_, i) => {
      const depth = Math.random(); // 0 = far away, 1 = close

      // Closer items are bigger, more opaque, and move faster
      const scale = 0.5 + depth * 1.0; // Range: 0.5x to 1.5x normal size
      const opacity = 0.1 + depth * 0.4; // Range: 0.1 to 0.5 opacity
      const duration = 20 + Math.random() * 25; // Slow duration (20s - 45s) for a dreamy drift
      
      // Random start positions
      const initialLeft = Math.random() * 100;
      // Start some below the screen, some in the middle to ensure instant population
      const initialTop = Math.random() * 120; 
      
      // Movement targets (drift upwards and randomly sideways)
      // Move up by 120vh to ensure they clear the screen
      const targetY = -120; 
      // Drift left or right by up to 20vw
      const targetX = (Math.random() - 0.5) * 40; 

      // Random rotation settings
      const initialRotation = Math.random() * 360;
      // Random spin speed and direction
      const rotationSpeed = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 180);

      return {
        id: i,
        emoji: elements[i % elements.length],
        left: `${initialLeft}vw`,
        top: `${initialTop}vh`,
        scale,
        opacity,
        targetY: `${targetY}vh`,
        targetX: `${targetX}vw`,
        initialRotation,
        targetRotation: initialRotation + rotationSpeed,
        duration,
        // Negative delay makes them appear as if they were already moving when the page loads
        delay: -(Math.random() * duration), 
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
       {/* Subtle overlay to soften the bottom edge */}
       <div className="absolute inset-0 bg-gradient-to-t from-rose-100/40 via-transparent to-transparent z-10"></div>

      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none will-change-transform text-3xl"
          style={{
              left: item.left,
              top: item.top,
              scale: item.scale,
              opacity: item.opacity,
              rotate: item.initialRotation,
          }}
          animate={{
            top: [item.top, item.targetY], // Drift upwards
            left: [item.left, `calc(${item.left} + ${item.targetX})`], // Drift sideways
            rotate: [item.initialRotation, item.targetRotation], // Constant slow spin
            opacity: [0, item.opacity, item.opacity, 0] // Fade in and out smoothly
          }}
          transition={{
            duration: item.duration,
            times: [0, 0.1, 0.8, 1], // Fade in quickly, stay visible, fade out slowly at end
            ease: "linear", // Linear movement for constant drifting speed
            repeat: Infinity,
            delay: item.delay, 
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingBackground;