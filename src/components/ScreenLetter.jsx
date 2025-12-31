import React from "react";
import { ArrowLeft, Heart } from "lucide-react";
import { motion } from "framer-motion";

// CSS for Fonts and Paper Texture
const css = `
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600&family=Homemade+Apple&display=swap');

.paper-texture {
  background-color: #f4e4bc;
  background-image: 
    linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), /* Lines */
    radial-gradient(#d0b486 1px, transparent 0.5px), /* Tiny dots/noise */
    radial-gradient(#e6d5aa 15%, transparent 16%); /* Blotches */
  background-size: 100% 2.5rem, 10px 10px, 200px 200px;
  box-shadow: inset 0 0 60px rgba(139, 69, 19, 0.15); /* Vintage Vignette */
}

.handwritten {
  font-family: 'Dancing Script', cursive;
}

.signature {
  font-family: 'Homemade Apple', cursive;
}
`;

const ScreenLetter = ({ onBack }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center py-10 px-4 relative z-50">
      
      {/* Inject Styles */}
      <style>{css}</style>

      {/* Back Button */}
      <button 
        onClick={onBack} 
        className="fixed top-6 left-6 z-50 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-rose-50 text-rose-600 transition-all hover:scale-110"
      >
        <ArrowLeft size={24} />
      </button>

      {/* --- THE SCROLL CONTAINER --- */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        className="w-full max-w-3xl paper-texture shadow-2xl relative overflow-hidden border-x-[1px] border-[#cbb389] origin-top"
      >
        {/* Top Roll (Wood/Scroll Effect) */}
        <div className="h-14 bg-gradient-to-r from-[#5c4033] via-[#8b5a2b] to-[#5c4033] w-[104%] -ml-[2%] shadow-lg relative z-20 rounded-full flex items-center justify-center">
            <div className="w-full h-1/2 bg-white/10 blur-sm rounded-full"></div>
        </div>

        {/* --- CONTENT AREA --- */}
        <div className="p-8 md:p-16 relative">
          
          {/* --- DECORATIONS --- */}
          
          {/* 1. Wax Seal (Realistic) */}
          <div className="absolute top-8 right-8 md:right-16 transform rotate-12 drop-shadow-xl z-10">
             <div className="w-24 h-24 bg-[#800000] rounded-full border-4 border-[#600000] flex items-center justify-center shadow-inner relative overflow-hidden">
               {/* Inner Ring */}
               <div className="w-20 h-20 border-2 border-[#a00000] rounded-full flex items-center justify-center opacity-80">
                 <Heart fill="#500000" className="text-[#300000] w-12 h-12 drop-shadow-sm" />
               </div>
               {/* Shine effect */}
               <div className="absolute top-2 left-4 w-6 h-4 bg-white opacity-20 blur-md rounded-full rotate-45"></div>
             </div>
          </div>

          {/* 2. Vintage Stamp */}
          <div className="absolute top-40 right-6 w-24 h-28 border-[3px] border-dotted border-gray-400/60 opacity-70 flex flex-col items-center justify-center transform rotate-3 mix-blend-multiply">
            <div className="text-[10px] uppercase font-serif text-gray-500 tracking-widest">Postage</div>
            <Heart size={30} className="text-gray-400 my-2" />
            <div className="text-[10px] uppercase font-serif text-gray-500 tracking-widest">Paid</div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border border-gray-800 rounded-full opacity-30"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border border-gray-800 rounded-full opacity-30 animate-pulse"></div>
          </div>

          {/* 3. Coffee/Ink Stains */}
          <div className="absolute bottom-40 left-10 w-24 h-24 bg-[#8b4513] rounded-full opacity-10 blur-2xl pointer-events-none mix-blend-multiply"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-[#8b4513] rounded-full opacity-05 blur-3xl pointer-events-none mix-blend-multiply"></div>


          {/* --- TEXT CONTENT (Handwritten) --- */}
          <div className="handwritten text-xl md:text-3xl text-[#2c2c2c] leading-[2.5rem] md:leading-[3rem] tracking-wide relative z-10">
            
            {/* Date */}
            <p className="text-right text-lg md:text-xl text-gray-500 mb-8 font-sans opacity-70">
              {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            {/* Salutation */}
            <h1 className="text-4xl md:text-5xl text-[#8b0000] mb-12 font-bold transform -rotate-2">
              My Dearest Love,
            </h1>

            {/* Body Paragraphs */}
            <p className="mb-8 indent-8 first-letter:text-6xl first-letter:text-[#8b0000] first-letter:font-serif first-letter:mr-2 first-letter:float-left">
              It feels strange to write this down, because words often fail to capture exactly how I feel about you. But I wanted to try, because you deserve to know just how deeply you are loved.
            </p>

            <p className="mb-8 indent-8">
              Do you remember when we first started talking? I honestly had no idea that you would become the most important person in my world. It’s funny how life works—how one decision, one moment, can change the entire trajectory of your future. You were that moment for me.
            </p>

            <p className="mb-8 indent-8">
              There are days when the world feels heavy, when everything is loud and chaotic. But then, I look at you, or I hear your voice, and suddenly everything is quiet. You are my calm in the storm. You are the place I go to when I need to feel safe.
            </p>

            <p className="mb-8 indent-8">
              I love the way you laugh (it’s my favorite sound), I love your kindness, and I even love your stubbornness (sometimes!). I love that I can be completely myself around you, without any masks or pretenses.
            </p>

            <p className="mb-12 indent-8">
              No matter where life takes us, know this: My heart is, and will always be, yours to keep.
            </p>

            {/* Sign Off */}
            <div className="mt-16 mr-8 text-right">
              <p className="text-2xl text-gray-600 mb-4 transform rotate-1">With all my love,</p>
              
              {/* Signature */}
              <div className="signature text-4xl md:text-5xl text-[#8b0000] font-bold transform -rotate-3 inline-block relative">
                Your Forever Person
                {/* Underline for signature */}
                <svg className="absolute w-full h-10 -bottom-4 left-0 text-[#8b0000] opacity-80" viewBox="0 0 200 20">
                  <path d="M0,10 Q100,20 200,5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>

            {/* P.S. */}
            <div className="mt-16 text-left">
               <p className="text-lg md:text-xl text-gray-500 transform rotate-1">
                 <span className="font-bold text-[#8b0000]">P.S.</span> Open the "Coupons" section, I think you'll like it ;)
               </p>
            </div>

          </div>
        </div>

        {/* Bottom Roll (Wood/Scroll Effect) */}
        <div className="h-16 bg-gradient-to-r from-[#5c4033] via-[#8b5a2b] to-[#5c4033] w-[104%] -ml-[2%] shadow-2xl relative z-20 rounded-full mt-[-2px] flex items-center justify-center">
             <div className="w-1/2 h-2 bg-black/20 rounded-full blur-[1px]"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default ScreenLetter;