import React, { useState } from "react";
import { ArrowLeft, Lock, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ScreenNewYear = ({ onBack }) => {
  const [inputCode, setInputCode] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const CORRECT_CODE = "11-01-2024"; 
  const DRIVE_EMBED_LINK = "https://drive.google.com/file/d/1e_c7HRSe3rdOL8jG10oUYZMz_mcWHAjb/preview"; 

  const handleUnlock = (e) => {
    e.preventDefault();
    if (inputCode === CORRECT_CODE) {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="w-full min-h-[90vh] flex items-center justify-center px-4 relative z-20 py-10">
      
      {/* Back Button */}
      <button 
        onClick={onBack} 
        className="absolute top-6 left-6 bg-white/80 p-3 rounded-full shadow-lg text-rose-500 hover:scale-110 transition-transform z-50"
      >
        <ArrowLeft size={24} />
      </button>

      <AnimatePresence mode="wait">
        
        {/* --- STATE 1: LOCKED --- */}
        {!isUnlocked ? (
          <motion.div
            key="lock-screen"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, x: error ? [0, -10, 10, -10, 10, 0] : 0 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[2rem] shadow-2xl w-full max-w-md text-center"
          >
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <Lock size={40} className="text-rose-500" />
            </div>

            <h2 className="text-2xl font-bold text-rose-900 mb-2 font-cute">Locked Surprise 🔒</h2>
            <p className="text-rose-700/80 mb-6 font-soft text-sm">
              To open this gift, tell us our Anniversary Date.
            </p>

            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="text"
                placeholder="DD-MM-YYYY"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                className="w-full bg-white/60 border-2 border-rose-200 rounded-xl px-4 py-3 text-center text-rose-900 font-bold tracking-widest placeholder:text-rose-300 focus:outline-none focus:border-rose-500 transition-colors"
              />
              
              {error && (
                <p className="text-red-500 text-xs font-bold animate-pulse">
                  Wrong date! Hint: 11-01-2024
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
              >
                Unlock Gift 🔓
              </button>
            </form>
          </motion.div>
        ) : (
          
          /* --- STATE 2: UNLOCKED (VERTICAL PLAYER) --- */
          <motion.div
            key="video-screen"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md flex flex-col items-center" // max-w-md kar diya taaki phone jaisa dikhe
          >
            <div className="w-full bg-black/80 backdrop-blur-md p-2 rounded-[2.5rem] border-4 border-white/50 shadow-2xl relative overflow-hidden">
              
              <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-rose-600/90 backdrop-blur text-white px-5 py-1.5 rounded-full shadow-lg font-bold text-xs flex items-center gap-2 whitespace-nowrap z-30 pointer-events-none">
                <Heart size={12} fill="white" /> Happy New Year <Heart size={12} fill="white" />
              </div>

              {/* CHANGED: aspect-video (16:9) hata kar 'aspect-[9/16]' kar diya.
                 Isse player vertical ho jayega aur video HD mein chalegi.
              */}
              <div className="relative w-full aspect-[9/16] rounded-[2rem] overflow-hidden bg-black">
                <iframe 
                  src={DRIVE_EMBED_LINK}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  title="New Year Video"
                ></iframe>
              </div>

            </div>
            
            <p className="text-center text-rose-800/80 mt-6 font-soft text-sm bg-white/40 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">
              ✨ Making memories with you is my favorite thing to do.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ScreenNewYear;