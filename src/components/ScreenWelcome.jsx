import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Clock, PartyPopper, ShieldCheck, X } from "lucide-react";

// Injecting Fonts
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Nunito:wght@400;600;700&family=Bangers&display=swap');

.font-cute { font-family: 'Fredoka', sans-serif; }
.font-soft { font-family: 'Nunito', sans-serif; }
.font-party { font-family: 'Bangers', system-ui; letter-spacing: 2px; }
`;

// --- MINI CONFETTI COMPONENT ---
const Confetti = () => {
  const pieces = [...Array(100)].map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    color: ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff"][Math.floor(Math.random() * 5)],
    shape: Math.random() > 0.5 ? "50%" : "0%",
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, rotate: 0, opacity: 1 }}
          animate={{ y: "110vh", rotate: 720, opacity: 0 }}
          transition={{ duration: 3 + Math.random() * 2, delay: p.delay, repeat: Infinity, ease: "linear" }}
          className="absolute w-3 h-3 shadow-sm"
          style={{ backgroundColor: p.color, borderRadius: p.shape }}
        />
      ))}
    </div>
  );
};

const ScreenWelcome = ({ onYes, onNo }) => {
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isCelebration, setIsCelebration] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  
  // --- ADMIN BYPASS STATES ---
  const [showBypassInput, setShowBypassInput] = useState(false);
  const [bypassCode, setBypassCode] = useState("");
  const [isBypassed, setIsBypassed] = useState(false);

  // 🔴 TARGET DATE
  const TARGET_DATE = "January 1, 2026 00:00:00"; 
  const ADMIN_PASSWORD = "821859"; // 🔑 Secret Code

  useEffect(() => {
    // Agar bypass kar diya hai, toh timer mat chalao
    if (isBypassed) return;

    const timer = setInterval(() => {
      const difference = new Date(TARGET_DATE) - new Date();
      
      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft(null);
        triggerCelebration();
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [hasCelebrated, isBypassed]);

  const triggerCelebration = () => {
    if (!hasCelebrated) {
      setIsCelebration(true);
      setHasCelebrated(true);
      setTimeout(() => {
        setIsCelebration(false);
      }, 6000);
    }
  };

  const handleBypassSubmit = (e) => {
    e.preventDefault();
    if (bypassCode === ADMIN_PASSWORD) {
      setIsBypassed(true); // Stop Timer Logic
      setTimeLeft(null);   // Remove Timer UI
      triggerCelebration(); // Start Party
      setShowBypassInput(false); // Hide Input
    } else {
      alert("Wrong code! 🚫");
    }
  };

  const moveButton = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoBtnPosition({ x: randomX, y: randomY });
  };

  return (
    <div className="relative z-10 w-full max-w-md px-4">
      <style>{css}</style>
      
      {/* --- BIG PARTY OVERLAY (5 Seconds) --- */}
      <AnimatePresence>
        {isCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/80 backdrop-blur-md text-center p-4"
          >
             <Confetti />
             <motion.div 
               animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
               transition={{ repeat: Infinity, duration: 0.5 }}
               className="mb-8"
             >
                <PartyPopper size={100} className="text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]" />
             </motion.div>
             <motion.h1 
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="font-party text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-rose-500 to-purple-600 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)] leading-tight"
             >
               HAPPY<br/>NEW YEAR
             </motion.h1>
             <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               delay={0.5}
               className="font-party text-4xl text-white mt-4 tracking-widest animate-pulse"
             >
               2025
             </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN CARD --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
        className="relative bg-white/40 backdrop-blur-2xl border border-white/80 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(255,0,100,0.15)] text-center overflow-visible"
      >
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-rose-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-24 h-24 bg-gradient-to-tr from-rose-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg shadow-rose-300/50 border-4 border-white"
        >
          {timeLeft && !isBypassed ? (
             <Clock fill="white" className="text-white w-12 h-12" />
          ) : (
             <Heart fill="white" className="text-white w-12 h-12" />
          )}
        </motion.div>

        {/* --- CONDITIONAL UI --- */}
        {timeLeft && !isBypassed ? (
          /* STATE 1: COUNTDOWN */
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="font-soft text-rose-800 font-bold tracking-widest uppercase text-xs mb-3">
              Wait for it... <Sparkles className="inline w-3 h-3 mb-1 text-yellow-500" />
            </h2>
            
            <h1 className="font-cute text-3xl text-gray-800 mb-6 leading-tight">
              Gift unlocks in:
            </h1>
            
            <div className="grid grid-cols-4 gap-2 mb-8 font-cute text-rose-600">
               {["days", "hours", "minutes", "seconds"].map((unit) => (
                 <div key={unit} className="bg-white/60 rounded-xl p-2 flex flex-col items-center shadow-sm border border-white">
                    <span className="text-2xl md:text-3xl font-bold">
                      {timeLeft[unit].toString().padStart(2, '0')}
                    </span>
                    <span className="text-[9px] uppercase font-soft opacity-60">{unit}</span>
                 </div>
               ))}
            </div>
            
            <p className="font-soft text-gray-600 text-sm font-semibold bg-white/50 py-2 px-4 rounded-full inline-block">
              🔒 Patience is bitter, but its fruit is sweet!
            </p>

            {/* --- ADMIN BYPASS TRIGGER (Hiddenish) --- */}
            <div className="mt-6 flex flex-col items-center justify-center">
              {!showBypassInput ? (
                 <button 
                   onClick={() => setShowBypassInput(true)}
                   className="text-[10px] text-gray-400 hover:text-rose-500 underline opacity-30 hover:opacity-100 transition-opacity"
                 >
                   (Admin Options)
                 </button>
              ) : (
                 <motion.form 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   onSubmit={handleBypassSubmit}
                   className="flex items-center gap-2 bg-white/80 p-1 rounded-full border border-rose-200 mt-2"
                 >
                   <input 
                     type="password" 
                     placeholder="Code " 
                     value={bypassCode}
                     onChange={(e) => setBypassCode(e.target.value)}
                     className="w-20 px-2 py-1 text-xs rounded-full bg-transparent focus:outline-none"
                   />
                   <button type="submit" className="bg-rose-500 text-white p-1 rounded-full">
                     <ShieldCheck size={12} />
                   </button>
                   <button type="button" onClick={() => setShowBypassInput(false)} className="text-gray-400 p-1">
                     <X size={12} />
                   </button>
                 </motion.form>
              )}
            </div>

          </motion.div>

        ) : (
          /* STATE 2: UNLOCKED (Gift Mode) */
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-soft text-rose-800 font-bold tracking-widest uppercase text-xs mb-3">
              Hey You! <Sparkles className="inline w-3 h-3 mb-1 text-yellow-500" />
            </h2>
            <h1 className="font-cute text-4xl md:text-5xl text-gray-800 mb-6 leading-tight">
              Happy <span className="text-rose-500 drop-shadow-sm">New Year!</span>
            </h1>
            <p className="font-soft text-gray-600 mb-10 text-lg font-semibold leading-relaxed">
              I have a special surprise for you. Are you ready?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center font-cute w-full relative z-50">
              <motion.button
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                onClick={onYes}
                className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl shadow-rose-500/30 flex items-center justify-center gap-2 relative z-50 border-b-4 border-rose-700 hover:border-rose-800 active:border-0 active:translate-y-1 transition-all cursor-pointer"
              >
                YES! 🎁
              </motion.button>
              <motion.button
                animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={moveButton} 
                onClick={moveButton}      
                className="w-full sm:w-auto bg-white/50 backdrop-blur-sm text-gray-500 px-8 py-4 rounded-full font-bold text-lg shadow-sm border border-white hover:bg-white hover:text-rose-500 transition-colors relative z-10 cursor-pointer"
              >
                No thanks
              </motion.button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ScreenWelcome;