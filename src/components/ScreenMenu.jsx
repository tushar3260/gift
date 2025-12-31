import React from "react";
import { Mail, Camera, Sprout, Ticket, Sparkles, Star, Gift } from "lucide-react";
import { motion } from "framer-motion";

// Fonts injection
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&family=Nunito:wght@400;600;700&display=swap');
.font-cute { font-family: 'Fredoka', sans-serif; }
.font-soft { font-family: 'Nunito', sans-serif; }
`;

const ScreenMenu = ({ navigate }) => {
  const items = [
    { 
      id: "letter", 
      icon: <Mail size={36} className="text-white drop-shadow-md" />, 
      label: "Love Letter", 
      desc: "Read my heart",
      gradient: "from-blue-400 to-cyan-300",
      shadow: "shadow-blue-300/50"
    },
    { 
      id: "gallery", 
      icon: <Camera size={36} className="text-white drop-shadow-md" />, 
      label: "Memories", 
      desc: "Our best moments",
      gradient: "from-violet-500 to-fuchsia-400",
      shadow: "shadow-violet-300/50"
    },
    { 
      id: "flowers", 
      icon: <Sprout size={36} className="text-white drop-shadow-md" />, 
      label: "Garden", 
      desc: "Plant our love",
      gradient: "from-emerald-400 to-green-300",
      shadow: "shadow-emerald-300/50"
    },
    { 
      id: "coupons", 
      icon: <Ticket size={36} className="text-white drop-shadow-md" />, 
      label: "Coupons", 
      desc: "Redeem gifts",
      gradient: "from-amber-400 to-orange-300",
      shadow: "shadow-amber-300/50"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto px-4 min-h-[85vh] flex flex-col justify-center py-10">
      <style>{css}</style>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-block p-3 bg-white/50 backdrop-blur-md rounded-full mb-4 shadow-sm border border-white/60">
          <Sparkles className="text-rose-500 w-6 h-6 animate-pulse" />
        </div>
        <h2 className="text-4xl font-cute font-bold text-rose-900 mb-2 drop-shadow-sm">
          Your Gifts 🎁
        </h2>
        <p className="font-soft text-rose-700/80 text-lg font-medium">
          Pick a surprise to open
        </p>
      </motion.div>
      
      {/* Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-5 mb-10"
      >
        {items.map((item) => (
          <motion.button
            key={item.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05, translateY: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.id)}
            className="relative group bg-white/60 backdrop-blur-xl p-5 rounded-[2rem] shadow-xl border border-white/80 flex flex-col items-center gap-4 text-center overflow-hidden transition-all hover:bg-white/80 hover:shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out pointer-events-none z-10 w-[200%] h-full transform skew-x-12"></div>

            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.gradient} ${item.shadow} shadow-lg flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300 border-4 border-white`}>
              {item.icon}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white opacity-20 rounded-full blur-[2px]"></div>
            </div>

            <div className="z-20">
              <span className="block font-cute font-bold text-xl text-gray-800 group-hover:text-rose-600 transition-colors">
                {item.label}
              </span>
              <span className="block font-soft text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1 group-hover:text-rose-400 transition-colors">
                {item.desc}
              </span>
            </div>

            <Star size={16} className="absolute top-4 right-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-spin-slow" />
          </motion.button>
        ))}
      </motion.div>
      
      {/* --- NEW YEAR GIFT BUTTON --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full flex justify-center pb-8"
      >
        <button
          onClick={() => navigate("newyear")}
          className="relative group bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 bg-size-200 text-white font-bold font-cute text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-rose-500/40 hover:scale-105 transition-all animate-gradient bg-[length:200%_auto] hover:bg-right"
        >
           <span className="flex items-center gap-2">
             <Gift className="animate-bounce" /> Click here to open your New Year Gift 🎆
           </span>
           
           {/* Glow Effect */}
           <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 blur-md transition-opacity"></div>
        </button>
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-rose-800/60 font-soft text-sm italic"
      >
        "Made with all my heart, just for you."
      </motion.p>
    </div>
  );
};

export default ScreenMenu;