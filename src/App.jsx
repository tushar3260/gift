import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { clickSound, bgMusic } from "./utils"; // Ensure utils is imported

// Importing Components
import FloatingBackground from "./components/FloatingBackground";
import ScreenWelcome from "./components/ScreenWelcome";
import ScreenRejection from "./components/ScreenRejection";
import ScreenMenu from "./components/ScreenMenu";
import ScreenLetter from "./components/ScreenLetter";
import ScreenGallery from "./components/ScreenGallery";
import ScreenGarden from "./components/ScreenGarden";
import ScreenCoupons from "./components/ScreenCoupons";
import ScreenNewYear from "./components/ScreenNewYear";

const App = () => {
  const [screen, setScreen] = useState("welcome");
  const [audioEnabled, setAudioEnabled] = useState(false);

  // --- MUSIC TOGGLE FUNCTION ---
  const toggleMusic = () => {
    if (audioEnabled) {
      bgMusic.pause();
    } else {
      bgMusic.play().catch((e) => console.log("Music play failed:", e));
    }
    setAudioEnabled(!audioEnabled);
  };

  // --- NAVIGATION FUNCTION ---
  const navigate = (target) => {
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
    setScreen(target);
  };

  // --- NEW: SPECIAL START FUNCTION ---
  // Ye function tab chalega jab user "YES" dabayega
  const handleStart = () => {
    // 1. Click Sound bajao
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
    
    // 2. Background Music start karo
    bgMusic.volume = 0.5; // Awaz thodi soft rakho (optional)
    bgMusic.play().catch((e) => console.log("Browser blocked music:", e));
    setAudioEnabled(true); // Icon ko "On" dikhao
    
    // 3. Screen change karo
    setScreen("menu");
  };

  return (
    <div className="min-h-screen bg-[#fff0f3] text-gray-800 font-sans overflow-x-hidden relative">
      <div className="fixed inset-0 bg-gradient-to-br from-pink-100 via-red-50 to-rose-100 z-0" />
      <div className="fixed -top-40 -right-40 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="fixed top-40 -left-20 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" />
      
      <FloatingBackground />

      {/* Music Toggle Button */}
      <button 
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
      >
        {audioEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Main Content Area */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center py-10">
        <AnimatePresence mode="wait">
          
          {screen === "welcome" && (
            // Yahan humne 'navigate' ki jagah 'handleStart' lagaya hai
            <ScreenWelcome key="welcome" onYes={handleStart} onNo={() => navigate("rejection")} />
          )}
          
          {screen === "rejection" && (
            <ScreenRejection key="rejection" onRetry={() => navigate("welcome")} />
          )}
          {screen === "menu" && (
            <ScreenMenu key="menu" navigate={navigate} />
          )}
          {screen === "letter" && (
            <ScreenLetter key="letter" onBack={() => navigate("menu")} />
          )}
          {screen === "gallery" && (
            <ScreenGallery key="gallery" onBack={() => navigate("menu")} />
          )}
          {screen === "flowers" && (
            <ScreenGarden key="flowers" onBack={() => navigate("menu")} />
          )}
          {screen === "coupons" && (
            <ScreenCoupons key="coupons" onBack={() => navigate("menu")} />
          )}
          {screen === "newyear" && (
            <ScreenNewYear key="newyear" onBack={() => navigate("menu")} />
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;