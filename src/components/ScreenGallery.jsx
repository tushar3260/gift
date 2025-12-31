import React, { useState } from "react";
import { ArrowLeft, X, Maximize2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MEMORIES } from "../utils";

// Random stickers for decoration
const STICKERS = ["💖", "✨", "🎀", "🌟", "🧸", "🦋", "💌"];

const ScreenGallery = ({ onBack }) => {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="w-full min-h-screen px-4 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-4">
        <button 
          onClick={onBack} 
          className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-rose-50 text-rose-500 transition-all hover:scale-110 z-50"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="text-right">
          <h2 className="text-3xl font-cute font-bold text-rose-900 drop-shadow-sm">Memory Lane</h2>
          <p className="font-soft text-rose-600 text-sm">Drag photos to play!</p>
        </div>
      </div>
      
      {/* --- GRID LAYOUT --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto perspective-1000">
        {MEMORIES.map((mem, i) => {
          // Random Rotation for "Messy" Look
          const rotation = i % 2 === 0 ? -3 : 3; 
          const sticker = STICKERS[i % STICKERS.length];

          return (
            <motion.div
              layoutId={`card-${i}`}
              key={i}
              onClick={() => setSelectedId(i)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              
              // DRAG INTERACTIONS
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.2}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, cursor: "grab" }}
              whileTap={{ scale: 0.95, cursor: "grabbing" }}
              
              className="relative bg-white p-3 pb-12 rounded-sm shadow-xl transform transition-shadow duration-300 hover:shadow-2xl border border-gray-100"
              style={{ rotate: rotation }}
            >
              {/* Washi Tape Effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-rose-200/80 opacity-90 rotate-1 shadow-sm z-20 backdrop-blur-sm" 
                   style={{ clipPath: "polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)" }}></div>

              {/* Image Container */}
              <div className="aspect-[4/3] bg-gray-100 overflow-hidden mb-3 border border-gray-200 relative group">
                <motion.img 
                  src={mem.url} 
                  alt="memory" 
                  className="w-full h-full object-cover" 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Click Hint */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Maximize2 className="text-white drop-shadow-md" />
                </div>
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <p className="font-[cursive] text-2xl text-gray-700 transform -rotate-1 opacity-90">
                  {mem.caption}
                </p>
                <p className="text-[10px] text-gray-400 font-sans uppercase tracking-widest mt-1">
                  {new Date().getFullYear()} • Love
                </p>
              </div>

              {/* Cute Sticker on Corner */}
              <div className="absolute -bottom-4 -right-2 text-4xl filter drop-shadow-md transform rotate-12 hover:scale-125 transition-transform">
                {sticker}
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* --- MODAL (FULL SCREEN VIEW) --- */}
      <AnimatePresence>
        {selectedId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={`card-${selectedId}`}
              className="bg-white p-4 pb-16 rounded-lg shadow-2xl max-w-lg w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute -top-4 -right-4 bg-rose-500 text-white p-2 rounded-full shadow-lg hover:bg-rose-600 z-50"
              >
                <X size={24} />
              </button>

              {/* Big Image */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded border border-gray-100 shadow-inner">
                <img 
                  src={MEMORIES[selectedId].url} 
                  alt="Full memory" 
                  className="w-full h-full object-cover" 
                />
              </div>

              {/* Caption Large */}
              <div className="absolute bottom-6 left-0 right-0 text-center">
                 <h3 className="font-[cursive] text-3xl text-gray-800">
                  {MEMORIES[selectedId].caption}
                 </h3>
                 <div className="flex justify-center gap-1 mt-2">
                   <Sparkles className="text-yellow-400 w-4 h-4" />
                   <span className="text-xs font-sans text-gray-400 uppercase tracking-widest">
                     Core Memory Unlocked
                   </span>
                   <Sparkles className="text-yellow-400 w-4 h-4" />
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ScreenGallery;