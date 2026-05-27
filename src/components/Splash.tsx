import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Splash() {
  const [formattedDate, setFormattedDate] = useState("26 May, 2026");

  useEffect(() => {
    try {
      const now = new Date();
      const day = now.getDate().toString().padStart(2, "0");
      const month = now.toLocaleString("en-US", { month: "short" });
      const year = now.getFullYear();
      setFormattedDate(`${day} ${month}, ${year}`);
    } catch (e) {
      // Fallback
    }
  }, []);

  const handleScrollDown = () => {
    const mainSection = document.getElementById("hero-section");
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="splash-cover"
      className="relative h-screen w-full flex flex-col justify-between p-6 sm:p-10 md:p-14 overflow-hidden bg-[#050505] text-white select-none"
    >
      {/* Background radial spotlight grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vh] rounded-full bg-[#ff0055]/5 blur-[160px] pointer-events-none" />
        
        {/* Subtle decorative fine axis lines */}
        <div className="absolute inset-x-0 top-12 h-[1px] bg-neutral-900/40" />
        <div className="absolute inset-x-0 bottom-12 h-[1px] bg-neutral-900/40" />
        <div className="absolute inset-y-0 left-12 w-[1px] bg-neutral-900/40" />
        <div className="absolute inset-y-0 right-12 w-[1px] bg-neutral-900/40" />
      </div>

      {/* --- TOP ROW / HEADER CONTROL --- */}
      <div className="relative z-10 w-full flex justify-between items-center font-sans">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] sm:text-xs tracking-[0.15em] font-medium text-neutral-400 uppercase"
        >
          Security & Systems Presentation
        </motion.div>
        
        <motion.button
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onClick={handleScrollDown}
          className="group flex items-center space-x-2 text-[11px] sm:text-xs tracking-[0.15em] text-neutral-400 hover:text-[#ff0055] transition-colors focus:outline-none pointer-events-auto cursor-pointer"
        >
          <span>{formattedDate}</span>
          <ArrowRight className="w-4 h-4 text-[#ff0055] group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* --- CENTRE COMPOSITION: OVERLAPPING WORDPLATE --- */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center w-full max-w-7xl mx-auto my-auto relative">
        <div className="relative w-full flex justify-center items-center py-10">
          
          {/* Sibling center radial glow element behind the text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[35vh] sm:w-[50vw] sm:h-[40vh] rounded-full bg-[#ff0055]/12 blur-[100px] pointer-events-none select-none z-0 mix-blend-screen" />
          
          <div className="relative inline-block select-none pb-6">
            {/* Big typographic element styled exactly like "HI!!" */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[9vw] sm:text-[8vw] md:text-[7vw] font-serif font-extrabold tracking-tighter leading-none text-white select-none uppercase drop-shadow-[4px_4px_0_#ff0055] relative z-10"
              style={{
                fontFamily: "var(--font-serif), sans-serif",
              }}
            >
              portfolio
            </motion.h1>

            {/* Handwritten-style but serif bold signature "-Bhavishya Jakhar" just below it, positioned at the bottom right corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.8, type: "spring" }}
              className="absolute -bottom-1 right-1 sm:right-3 select-none pointer-events-none whitespace-nowrap z-20"
            >
              <span 
                className="font-serif font-extrabold text-[2.2vw] sm:text-[1.8vw] md:text-[1.4vw] lg:text-[1.2vw] text-white leading-none tracking-tight select-none block uppercase drop-shadow-[2.5px_2.5px_0_#ff0055]"
                style={{
                  fontFamily: "var(--font-serif), sans-serif",
                }}
              >
                -Bhavishya Jakhar
              </span>
            </motion.div>
          </div>

        </div>
      </div>

      {/* --- BOTTOM ROW / METADATA COLUMN FOOTER --- */}
      <div className="relative z-10 w-full pt-4 border-t border-neutral-900/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-center md:text-left text-[11px] sm:text-xs font-sans tracking-wide text-neutral-400">
          
          {/* Column 1: Handle/Alias */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:items-start"
          >
            <span className="text-neutral-500 text-[10px] uppercase tracking-widest font-mono">ALIAS //</span>
            <span className="text-white font-medium">@Bhavi</span>
          </motion.div>

          {/* Column 2: Digital Matrix URL */}
          <motion.a 
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col md:items-start hover:text-[#ff0055] transition-colors cursor-pointer pointer-events-auto"
          >
            <span className="text-neutral-500 text-[10px] uppercase tracking-widest font-mono">NETWORK //</span>
            <span className="text-white hover:text-[#ff0055] font-medium truncate max-w-xs transition-colors">linkedin.com/in/bhavishya</span>
          </motion.a>

          {/* Column 3: Location Coordinates */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:items-start"
          >
            <span className="text-neutral-500 text-[10px] uppercase tracking-widest font-mono">LOCATION //</span>
            <span className="text-white font-medium">{PERSONAL_INFO.location}</span>
          </motion.div>

          {/* Column 4: Secure Email Portal */}
          <motion.a 
            href={`mailto:${PERSONAL_INFO.email}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col md:items-start hover:text-[#ff0055] transition-colors cursor-pointer pointer-events-auto"
          >
            <span className="text-neutral-500 text-[10px] uppercase tracking-widest font-mono">COMMUNICATIONS //</span>
            <span className="text-white hover:text-[#ff0055] font-medium transition-colors break-all">{PERSONAL_INFO.email}</span>
          </motion.a>

        </div>
      </div>

      {/* Floating interactive scroll action pointer */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden md:block select-none pointer-events-auto">
        <button
          onClick={handleScrollDown}
          className="text-[9px] font-mono tracking-[0.3em] text-[#ff0055]/60 hover:text-[#ff0055] hover:scale-105 transition duration-300 pointer-events-auto cursor-pointer"
        >
          SCROLL DOWN TO EXPLORE ↓
        </button>
      </div>

    </section>
  );
}
