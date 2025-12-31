import React, { useState } from "react";
import { ArrowLeft, Ticket, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ScreenCoupons = ({ onBack }) => {
  const [redeemedIds, setRedeemedIds] = useState([]);

  const handleRedeem = (id) => {
    if (!redeemedIds.includes(id)) {
      setRedeemedIds([...redeemedIds, id]);
    }
  };

  const coupons = [
    // --- Warm / Dates ---
    { id: 1, emoji: "🍕", theme: "orange", title: "Dinner Date on Me", desc: "Valid for one dinner at a restaurant of your choice. Includes dessert." },
    { id: 2, emoji: "🎬", theme: "red", title: "Movie Night Boss", desc: "Admit One: Total control over movie selection and snack distribution." },
    { id: 3, emoji: "☕", theme: "amber", title: "Coffee & Walk", desc: "Redeem for a long, distraction-free walk with your favorite coffee." },
    
    // --- Love / Touch ---
    { id: 5, emoji: "💆‍♀️", theme: "pink", title: "20 Min Massage", desc: "Good for one relaxing massage session. Oils and candles included." },
    { id: 6, emoji: "🧖", theme: "purple", title: "Spa Night at Home", desc: "Full pampering package: Bubble bath, face masks, and chill vibes." },
    { id: 7, emoji: "🫂", theme: "fuchsia", title: "Unlimited Cuddles", desc: "Non-expiring pass for unlimited hugs and snuggles." },

    // --- Service ---
    { id: 9, emoji: "🧹", theme: "blue", title: "Chore Pass", desc: "I will complete one dreading chore of your choice instantly." },
    { id: 10, emoji: "🍳", theme: "sky", title: "Breakfast in Bed", desc: "Stay in bed. I will bring the pancakes, coffee, and love to you." },
    { id: 11, emoji: "🚗", theme: "cyan", title: "Passenger Princess", desc: "I drive, you DJ. No complaints about your music taste allowed." },

    // --- Special ---
    { id: 12, emoji: "🥺", theme: "green", title: "Forgiveness Card", desc: "Get out of jail free. I will forgive one mistake without argument." },
    { id: 13, emoji: "🤫", theme: "teal", title: "I Win This Argument", desc: "Play this card to instantly win any argument. I admit defeat." },
  ];

  // Helper to generate styles based on theme
  const getTheme = (theme) => {
    const styles = {
      orange: "bg-orange-50 text-orange-900 border-orange-200 from-orange-100 to-orange-50",
      red:    "bg-red-50 text-red-900 border-red-200 from-red-100 to-red-50",
      amber:  "bg-amber-50 text-amber-900 border-amber-200 from-amber-100 to-amber-50",
      rose:   "bg-rose-50 text-rose-900 border-rose-200 from-rose-100 to-rose-50",
      pink:   "bg-pink-50 text-pink-900 border-pink-200 from-pink-100 to-pink-50",
      purple: "bg-purple-50 text-purple-900 border-purple-200 from-purple-100 to-purple-50",
      fuchsia:"bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200 from-fuchsia-100 to-fuchsia-50",
      blue:   "bg-blue-50 text-blue-900 border-blue-200 from-blue-100 to-blue-50",
      sky:    "bg-sky-50 text-sky-900 border-sky-200 from-sky-100 to-sky-50",
      cyan:   "bg-cyan-50 text-cyan-900 border-cyan-200 from-cyan-100 to-cyan-50",
      green:  "bg-green-50 text-green-900 border-green-200 from-green-100 to-green-50",
      teal:   "bg-teal-50 text-teal-900 border-teal-200 from-teal-100 to-teal-50",
    };
    return styles[theme] || styles.rose;
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 h-[85vh] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="bg-white p-3 rounded-full shadow-sm hover:bg-rose-50 text-rose-500 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-rose-900 flex items-center gap-2">
              Love Vouchers <Ticket size={20} className="text-rose-400"/>
            </h2>
            <p className="text-rose-600 text-xs font-medium uppercase tracking-wider">Official & Valid Forever</p>
          </div>
        </div>
      </div>

      {/* Scrollable List */}
      <div className="space-y-6 overflow-y-auto flex-grow pr-2 pb-10 
        [&::-webkit-scrollbar]:w-2
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:bg-rose-200
        [&::-webkit-scrollbar-thumb]:rounded-full
      ">
        {coupons.map((coupon, i) => {
          const isRedeemed = redeemedIds.includes(coupon.id);
          const themeStyle = getTheme(coupon.theme);

          return (
            <motion.div
              key={coupon.id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={!isRedeemed ? { scale: 1.02, rotate: 1 } : {}}
              whileTap={!isRedeemed ? { scale: 0.98 } : {}}
              onClick={() => handleRedeem(coupon.id)}
              className={`
                group relative w-full h-40 flex rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300
                border border-white/50
                ${isRedeemed ? 'grayscale opacity-80 cursor-default' : 'cursor-pointer'}
              `}
            >
              {/* --- LEFT SIDE (Stub) --- */}
              <div className={`w-32 flex flex-col items-center justify-center relative bg-gradient-to-br ${themeStyle} border-r-2 border-dashed border-gray-300/50`}>
                <span className="text-5xl drop-shadow-md transform group-hover:scale-110 transition-transform duration-300">
                  {coupon.emoji}
                </span>
                <span className="mt-3 text-[10px] font-mono tracking-widest opacity-60 uppercase">
                  Valid No.
                </span>
                <span className="text-xs font-bold font-mono opacity-80">
                  LOVE-{coupon.id.toString().padStart(3, '0')}
                </span>

                {/* Semi-circles for Tear Effect */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#fff0f3] rounded-full shadow-inner" />
                <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#fff0f3] rounded-full shadow-inner" />
              </div>

              {/* --- RIGHT SIDE (Main Ticket) --- */}
              <div className="flex-1 bg-white relative p-5 flex flex-col justify-between">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="relative z-10">
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                    {coupon.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 font-medium leading-relaxed">
                    {coupon.desc}
                  </p>
                </div>

                {/* Footer / Barcode */}
                <div className="relative z-10 flex items-end justify-between mt-2">
                   <div className="flex flex-col">
                      <span className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">Terms & Conditions</span>
                      <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded-full inline-block">
                        ❤️ Redeemable Anytime
                      </span>
                   </div>
                   
                   {/* Fake Barcode */}
                   <div className="h-6 flex items-end gap-[2px] opacity-40">
                      {[...Array(15)].map((_, i) => (
                        <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'w-[1px]' : 'w-[3px]'} h-full`} />
                      ))}
                   </div>
                </div>

                {/* Decorative Sparkle */}
                <Sparkles size={16} className="absolute top-4 right-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* --- REDEEMED STAMP --- */}
              <AnimatePresence>
                {isRedeemed && (
                  <motion.div
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                  >
                    <div className="
                      border-[6px] border-rose-600 text-rose-600 
                      font-black text-4xl uppercase tracking-widest 
                      px-6 py-4 rounded-xl -rotate-12 opacity-90 
                      mix-blend-multiply bg-white/80 backdrop-blur-sm shadow-2xl
                    ">
                      REDEEMED
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ScreenCoupons;