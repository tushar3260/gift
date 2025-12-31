import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


// Add some simple CSS for the stamp texture and faint dots on the stub
const css = `
.stamp-texture {
  background-image: url("data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h4v4H0z' fill='none'/%3E%3Cpath d='M0 0h1v1H0z' fill='rgba(225, 29, 72, 0.2)'/%3E%3C/svg%3E");
}
.overlay-dots {
    background-image: radial-gradient(rgba(255,255,255,0.2) 20%, transparent 20%);
    background-size: 8px 8px;
}
/* Custom Scrollbar for Webkit browsers */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #fff1f2; 
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: #fda4af; 
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #fb7185; 
}
`;

// Inject the CSS styles
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = css;
document.head.appendChild(styleSheet);

export default ScreenCoupons;