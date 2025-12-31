import React from "react";
import { motion } from "framer-motion";

const ScreenRejection = ({ onRetry }) => (
  <motion.div 
    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
    className="text-center bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl border-2 border-red-100"
  >
    <div className="text-8xl mb-4">💔</div>
    <h1 className="text-3xl font-bold text-rose-800 mb-4">Wait, really?</h1>
    <p className="text-gray-600 mb-8 max-w-xs mx-auto">
      My heart just skipped a beat... surely you clicked the wrong button?
    </p>
    <motion.button
      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
      onClick={onRetry}
      className="bg-rose-500 text-white px-8 py-3 rounded-full font-bold shadow-lg"
    >
      Let me fix that! 🎀
    </motion.button>
  </motion.div>
);

export default ScreenRejection;