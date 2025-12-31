import React, { useState, useRef } from "react";
import { ArrowLeft, RefreshCw, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clickSound } from "../utils";

const ScreenGarden = ({ onBack }) => {
  const [plants, setPlants] = useState([]);
  const containerRef = useRef(null);

  const plantItem = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Sky limit (Horizon line is at approx 35%)
    if (y < rect.height * 0.35) return;

    // Realistic Logic: 
    // Objects closer to bottom (higher Y) should be larger (Perspective)
    // Objects closer to bottom should have higher Z-index
    const depthFactor = y / rect.height; // 0 to 1
    const scale = 0.5 + (depthFactor * 1.5); // Plants at back are 0.5x, front are 2.0x

    // Variety of items
    const flora = [
      { type: "flower", emoji: "🌻" }, { type: "flower", emoji: "🌹" }, 
      { type: "flower", emoji: "🌷" }, { type: "flower", emoji: "🪷" },
      { type: "flower", emoji: "🌸" }, { type: "flower", emoji: "🌺" },
      { type: "tree", emoji: "🌲" }, { type: "tree", emoji: "🌳" },
      { type: "shroom", emoji: "🍄" }, { type: "grass", emoji: "🌾" }
    ];

    const randomFlora = flora[Math.floor(Math.random() * flora.length)];

    const newItem = {
      id: Date.now(),
      emoji: randomFlora.emoji,
      x: x,
      y: y,
      scale: scale,
      rotation: Math.random() * 20 - 10, // Slight random tilt
      swayDuration: 3 + Math.random() * 2, // Random sway speed
      zIndex: Math.floor(y), // Sort by Y position for correct layering
    };
    
    clickSound.currentTime = 0; 
    clickSound.play().catch(() => {});
    setPlants((prev) => [...prev, newItem].sort((a, b) => a.zIndex - b.zIndex));
  };

  const clearGarden = (e) => {
    e.stopPropagation();
    setPlants([]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center">
      
      {/* Header Controls */}
      <div className="w-full flex items-center justify-between mb-4">
        <button 
          onClick={onBack} 
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md hover:bg-rose-50 text-rose-500 transition-all hover:scale-110"
        >
          <ArrowLeft size={24} />
        </button>
        
        <div className="bg-white/60 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">
          <h2 className="text-xl font-bold text-rose-900 flex items-center gap-2">
            Secret Garden <Wind size={18} className="animate-pulse text-blue-400"/>
          </h2>
        </div>

        <button 
          onClick={clearGarden} 
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md hover:bg-rose-50 text-rose-500 transition-all hover:rotate-180"
          title="Reset Garden"
        >
          <RefreshCw size={24} />
        </button>
      </div>

      {/* --- THE GARDEN CANVAS --- */}
      <div 
        ref={containerRef}
        onClick={plantItem}
        className="w-full aspect-[4/3] md:aspect-video bg-gradient-to-b from-blue-300 via-blue-100 to-green-100 rounded-[2rem] border-[6px] border-white shadow-2xl relative overflow-hidden cursor-pointer group isolate"
      >
        {/* 1. BACKGROUND LAYERS (Parallax Effect) */}
        
        {/* Sun */}
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-10 right-10 text-7xl opacity-90 blur-[1px]"
        >
          ☀️
        </motion.div>

        {/* Clouds */}
        <motion.div 
          animate={{ x: ["-20%", "120%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-16 left-0 text-6xl opacity-70 blur-sm"
        >
          ☁️
        </motion.div>
        
        {/* Distant Mountains (CSS Shapes) */}
        <div className="absolute bottom-[30%] left-0 right-0 h-40 flex items-end opacity-60 pointer-events-none">
           <div className="w-1/3 h-full bg-emerald-200 rounded-t-full transform scale-150 translate-y-10"></div>
           <div className="w-1/2 h-4/5 bg-emerald-300 rounded-t-full transform -translate-x-10"></div>
           <div className="w-1/3 h-3/4 bg-emerald-200 rounded-t-full transform translate-x-10"></div>
        </div>

        {/* Horizon Line / Back Grass */}
        <div className="absolute top-[35%] left-0 right-0 bottom-0 bg-gradient-to-b from-emerald-100 to-green-200 pointer-events-none" />

        {/* 2. INSTRUCTION TEXT */}
        <div className="absolute top-[40%] left-0 right-0 flex justify-center pointer-events-none z-50 transition-opacity duration-700 opacity-100 group-hover:opacity-0">
          <span className="bg-white/40 backdrop-blur-md border border-white/50 px-6 py-2 rounded-full text-green-900 font-bold shadow-lg animate-bounce">
            🌱 Tap soil to plant life
          </span>
        </div>

        {/* 3. FLORA RENDERING */}
        <AnimatePresence>
          {plants.map((item) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ 
                scale: item.scale, 
                opacity: 1, 
                y: 0,
                rotate: [item.rotation - 5, item.rotation + 5, item.rotation - 5] // Sway animation
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ 
                scale: { type: "spring", stiffness: 200, damping: 15 },
                rotate: { duration: item.swayDuration, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute origin-bottom transform -translate-x-1/2 -translate-y-[85%]"
              style={{ 
                left: item.x, 
                top: item.y,
                fontSize: "4rem", 
                zIndex: item.zIndex,
                filter: `drop-shadow(0px 10px 4px rgba(0,0,0,0.2))` // Realistic shadow
              }}
            >
              {item.emoji}
              
              {/* Ground Anchor Shadow (The dark spot on the ground) */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-[2px] -z-10" />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* 4. FOREGROUND OVERLAY (Grass blades at the very front) */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-green-600/20 to-transparent pointer-events-none z-[9999]" />
      </div>

      {/* --- THE QUOTE CARD --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-white/60 backdrop-blur-xl border border-rose-100 p-8 rounded-3xl shadow-xl max-w-2xl text-center relative overflow-hidden"
      >
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-rose-200 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
        
        <h3 className="text-2xl md:text-3xl font-[cursive] text-rose-900 mb-4 leading-relaxed relative z-10">
          "Love grows exactly where you water it."
        </h3>
        <div className="h-1 w-20 bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mb-4"></div>
        <p className="text-gray-700 font-serif text-lg leading-loose relative z-10">
          Just like this garden, our bond requires patience, care, and a little bit of sunshine every day. 
          Every moment we share is a seed planted for a beautiful tomorrow. 
          <span className="block mt-2 font-bold text-rose-600">Let's make it bloom forever. 🌷</span>
        </p>
      </motion.div>

    </div>
  );
};

export default ScreenGarden;