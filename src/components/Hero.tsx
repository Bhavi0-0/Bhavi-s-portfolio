import React from "react";
import { motion } from "motion/react";
import { Mail, Phone, ExternalLink, ArrowRight, CornerDownRight, Heart, FileText } from "lucide-react";
import { PERSONAL_INFO } from "../data";

interface HeroProps {
  onViewCV: () => void;
}

// ==========================================
// PORTFOLIO IMAGE PATH CONFIGURATION
// Place your image file in the public folder (e.g., /public/profile.jpg) 
// and update the file path below. You can easily modify this yourself!
// ==========================================
const PROFILE_IMAGE_PATH = "/src/assets/images/photo.jpeg";

export default function Hero({ onViewCV }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero-section" className="relative min-h-screen lg:h-screen lg:min-h-[920px] flex items-center justify-center pt-36 pb-28 sm:pb-36 lg:pt-44 lg:pb-24 px-6 overflow-hidden bg-[#050505] text-white">
      
      {/* Background Grid Lines & Coordinates */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-15">
        <div className="absolute inset-x-0 top-0 h-[1.2px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
        <div className="absolute inset-y-0 left-8 sm:left-16 w-[1px] bg-neutral-900" />
        <div className="absolute inset-y-0 right-8 sm:right-16 w-[1px] bg-neutral-900" />
        {/* Abstract Coordinate markers */}
        <div className="absolute top-28 left-4 sm:left-22 text-[8px] font-mono text-neutral-700 tracking-wider">
          LOC // DEL-IN [28.6139° N, 77.2090° E]
        </div>
        <div className="absolute bottom-12 right-4 sm:right-22 text-[8px] font-mono text-neutral-700 tracking-wider">
          SYS // ACTIVE_MATRIX_V4
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* ================= LEFT COLUMN: POLAROID CARD FRAME & DOODLE COLLAGE ================= */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center relative py-12">
            
            {/* 1. Behind-Card Flame Doodles (SVG elements rendered in glowing punk `#ff0055`) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="absolute -bottom-6 -right-2 md:bottom-2 md:right-8 w-64 h-64 pointer-events-none z-0 text-[#ff0055]/30 filter blur-[1px]"
            >
              {/* Giant flame drawing */}
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M 50 100 Q 20 80 20 50 Q 20 20 45 5 Q 35 35 50 55 Q 65 35 55 5 Q 80 20 80 50 Q 80 80 50 100 Z M 50 90 Q 68 75 68 55 Q 68 40 55 25 Q 60 45 50 60 Q 40 45 45 25 Q 32 40 32 55 Q 32 75 50 90 Z" />
              </svg>
            </motion.div>

            {/* 2. Top-Left Smiley Cross-Eye "X_X" Graffiti Doodle */}
            <motion.div
              initial={{ rotate: -25, scale: 0 }}
              animate={{ rotate: -15, scale: 1 }}
              transition={{ type: "spring", stiffness: 180, delay: 0.3 }}
              className="absolute -top-6 -left-4 sm:left-4 z-20 text-[#ff0055] select-none"
            >
              <div className="flex flex-col items-center">
                {/* Smiley Face Vector with Cross Eyes */}
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_0_8px_rgba(255,0,85,0.4)]">
                  {/* Left X eye */}
                  <line x1="25" y1="30" x2="41" y2="46" />
                  <line x1="41" y1="30" x2="25" y2="46" />
                  {/* Right X eye */}
                  <line x1="59" y1="30" x2="75" y2="46" />
                  <line x1="75" y1="30" x2="59" y2="46" />
                  {/* Smile with ticks */}
                  <path d="M 25 65 Q 50 82 75 65" />
                  <line x1="20" y1="62" x2="28" y2="68" />
                  <line x1="80" y1="62" x2="72" y2="68" />
                </svg>
                <span className="font-graffiti text-xs uppercase tracking-widest text-white mt-1 rotate-6">ABOUT ME</span>
              </div>
            </motion.div>

            {/* 3. Small flame sticker top left */}
            <div className="absolute top-2 left-32 md:left-40 text-[#ff0055] w-9 h-9 opacity-80 z-20 animate-bounce">
              <svg viewBox="0 0 100 100" fill="currentColor">
                <path d="M 50 5 Q 30 40 50 70 Q 70 40 50 5 Z" />
              </svg>
              <span className="font-graffiti text-[10px] block text-center mt-1 select-none">#1</span>
            </div>

            {/* 4. DESIGNER • ILLUSTRATOR • ARTIST Circular Rotating Stamp */}
            <div className="absolute -left-12 bottom-20 sm:-left-16 z-30 pointer-events-none select-none">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="relative w-32 h-32 sm:w-36 sm:h-36"
              >
                <svg className="w-full h-full text-white/90" viewBox="0 0 100 100">
                  <defs>
                    <path
                      id="textRing"
                      d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    />
                  </defs>
                  <text className="font-mono text-[7px] tracking-[4px] uppercase fill-white font-bold">
                    <textPath xlinkHref="#textRing">
                      CYBER SECURITY • SYSTEM ENGINEER • CREATIVE DEV • 
                    </textPath>
                  </text>
                </svg>
                {/* Inside circle skull/shield grid silhouette */}
                <div className="absolute inset-4 rounded-full border border-dashed border-[#ff0055]/50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-xs">
                  <span className="text-[10px] font-mono text-[#ff0055] font-bold">IN-IN</span>
                </div>
              </motion.div>
            </div>

            {/* 5. 8-Point Star Graphic Stickers */}
            <div className="absolute -right-6 top-16 sm:-right-8 z-20 text-[#ff0055] drop-shadow-[0_0_8px_rgba(255,0,85,0.5)]">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-16 h-16 animate-pulse">
                <path d="M 50 0 L 58 38 L 96 20 L 68 46 L 100 50 L 68 54 L 96 80 L 58 62 L 50 100 L 42 62 L 4 80 L 32 54 L 0 50 L 32 46 L 4 20 L 42 38 Z" />
              </svg>
            </div>

            {/* 6. POLAROID TILT CONTAINER */}
            <motion.div 
              style={{ rotate: -4.5 }}
              className="w-[280px] sm:w-[320px] bg-neutral-100 p-4 pb-6 shadow-[24px_24px_60px_rgba(0,0,0,0.8)] border border-neutral-200 text-black flex flex-col justify-between relative z-10 text-left select-none group"
              whileHover={{ rotate: -1, scale: 1.03, y: -5 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            >
              {/* Polaroid Photo Frame - RAW VISUAL PRESERVATION */}
              <div className="w-full aspect-square bg-[#050505] overflow-hidden flex flex-col items-center justify-center relative border-[2.5px] border-neutral-300">
                {/* User's portrait - loaded raw with absolutely zero filters or structural crops */}
                <img
                  src={PROFILE_IMAGE_PATH}
                  alt="Bhavishya Jakhar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Polaroid Bottom Lip / Handwriting & Metadata */}
              <div className="pt-6 pb-2 px-1 relative">
                {/* Handwritten Big Annotation Title */}
                <h3 className="font-graffiti text-2xl sm:text-3xl text-neutral-900 leading-none tracking-wide -rotate-2">
                  BHAVISHYA
                </h3>
                
                <div className="mt-4 flex flex-wrap justify-between items-end gap-2 border-t border-dashed border-neutral-300 pt-3">
                  <div className="space-y-0.5">
                    <p className="font-mono text-[7px] text-neutral-500 uppercase tracking-widest">Nationality:</p>
                    <p className="font-mono text-[10px] font-bold text-neutral-800 uppercase tracking-wider">IN-IN (INDIA)</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-mono text-[7px] text-neutral-500 uppercase tracking-widest leading-none">Age / Class:</p>
                    <p className="font-graffiti text-base text-[#ff0055] rotate-3 inline-block font-bold">
                      20 YEARS
                    </p>
                  </div>
                </div>

                {/* Diagnostic bar at the bottom */}
                <div className="mt-4 text-[6.5px] font-mono text-neutral-400 tracking-tight flex justify-between uppercase">
                  <span>BU_CSE_24-28 (BENNETT)</span>
                  <span className="text-[#ff0055] font-bold">● ONLINE</span>
                </div>
              </div>

              {/* Red-Ink Cross Sticker Doodles on frame corner */}
              <div className="absolute -top-3 -right-3 z-30 text-[#ff0055] drop-shadow-md">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="12" className="w-8 h-8">
                  <line x1="15" y1="15" x2="85" y2="85" />
                  <line x1="85" y1="15" x2="15" y2="85" />
                </svg>
              </div>
            </motion.div>

          </div>

          {/* ================= RIGHT COLUMN: STRIKING BRUTALIST HEADING / COPY ================= */}
          <div className="lg:col-span-7 space-y-8 text-neutral-100 py-6">
            
            {/* Widescreen Gothic display "HI!!" */}
            <div className="relative select-none">
              <motion.h1 
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[4.5rem] sm:text-[7rem] lg:text-[8rem] font-serif font-extrabold tracking-tighter leading-none text-white select-none inline-block drop-shadow-[5px_5px_0_#ff0055]"
              >
                HI!!
              </motion.h1>
            </div>

            {/* Intro paragraph */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-4 max-w-2xl"
            >
              <p className="text-lg sm:text-xl font-mono text-neutral-300 leading-relaxed">
                My name is <span className="text-white font-bold font-serif underline decoration-2 decoration-[#ff0055] underline-offset-4">Bhavishya Jakhar</span>, I'm a computer science student, security explorer, and creative designer based in New Delhi, India.
              </p>
            </motion.div>

            {/* Custom Paragraph Layouts paired directly matching the screenshot style */}
            <div className="space-y-6 max-w-xl">
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="group border-l-[3.5px] border-[#ff0055] pl-4 space-y-1 bg-gradient-to-r from-[#ff0055]/5 to-transparent py-2 pr-2"
              >
                <div className="flex items-center space-x-2">
                  <h4 className="font-serif font-black text-white tracking-tight uppercase text-lg italic select-none group-hover:text-[#ff0055] transition duration-200">
                    Ever since
                  </h4>
                  <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">(THE BEGINNING)</span>
                </div>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                  I remember, I've always had a special interest in digital vulnerability landscapes, encryption mathematics, and systems engineering. I love translating cold security logs into elegant graphical designs.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.7 }}
                className="group border-l-[3.5px] border-white/60 pl-4 space-y-1 py-1"
              >
                <div className="flex items-center space-x-2">
                  <h4 className="font-serif font-black text-white tracking-tight uppercase text-lg italic select-none group-hover:text-[#ff0055] transition duration-200">
                    I live to
                  </h4>
                  <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">(THE FOCUS)</span>
                </div>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                  Discover and experience creative ways of building robust software systems, defending networks from threat agents, and formulating clean visual branding solutions.
                </p>
              </motion.div>

            </div>

            {/* Primary Action Button Suite */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button
                id="cta-scroll-contact"
                onClick={() => scrollToSection("contact-section")}
                className="bg-[#ff0055] hover:bg-rose-600 text-white px-6 py-3 font-semibold text-xs tracking-[0.18em] uppercase transition duration-300 pointer-events-auto cursor-pointer flex items-center gap-2 font-mono text-center"
              >
                Contact Me Direct
                <CornerDownRight className="w-3.5 h-3.5" />
              </button>

              <button
                id="cta-view-cv"
                onClick={onViewCV}
                className="bg-neutral-950 hover:bg-neutral-900 text-white border border-[#ff0055] px-6 py-3 font-semibold text-xs tracking-[0.18em] uppercase transition duration-300 pointer-events-auto cursor-pointer flex items-center gap-2 font-mono shadow-[0_0_10px_rgba(255,0,85,0.1)] hover:shadow-[0_0_18px_rgba(255,0,85,0.25)] hover:border-rose-400"
              >
                Download / View CV
                <FileText className="w-3.5 h-3.5 text-[#ff0055]" />
              </button>

              <button
                id="cta-scroll-skills"
                onClick={() => scrollToSection("skills-section")}
                className="bg-transparent border border-neutral-800 hover:border-[#ff0055]/50 hover:text-white text-neutral-400 px-6 py-3 font-semibold text-xs tracking-[0.18em] uppercase transition duration-300 pointer-events-auto cursor-pointer flex items-center gap-2 font-mono"
              >
                Technical Matrix
                <ArrowRight className="w-3.5 h-3.5 text-[#ff0055]" />
              </button>
            </motion.div>

            {/* Pillar badges matching the reference layout footer exactly */}
            <div className="pt-8 border-t border-neutral-900 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10.5px] text-neutral-400">
                
                {/* Email Pill */}
                <a 
                  id="email-badge-link"
                  href="mailto:bhavishya1844@gmail.com" 
                  className="flex items-center gap-2 px-3 py-1 bg-neutral-950 border border-neutral-900 rounded-full hover:border-[#ff0055]/60 hover:text-white transition duration-300"
                >
                  <Mail className="w-3.5 h-3.5 text-[#ff0055]" />
                  <span>bhavishya1844@gmail.com</span>
                </a>

                <span className="text-neutral-800 hidden sm:inline select-none">✦</span>

                {/* Phone Pill */}
                <div className="flex items-center gap-2 px-3 py-1 bg-neutral-950 border border-neutral-900 rounded-full">
                  <Phone className="w-3.5 h-3.5 text-neutral-700" />
                  <span>+91 8279218520</span>
                </div>

                <span className="text-neutral-800 hidden sm:inline select-none">✦</span>

                {/* LinkedIn Badge */}
                <a 
                  id="linkedin-badge-link"
                  href="https://www.linkedin.com/in/bhavishya-jakhar-67a452322/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1 bg-neutral-950 border border-neutral-900 rounded-full hover:border-[#ff0055]/60 hover:text-white transition duration-300"
                >
                  <ExternalLink className="w-3 h-3 text-[#ff0055]" />
                  <span>LinkedIn Profile</span>
                </a>

              </div>
            </div>

          </div>

        </div>
      </div>



    </section>
  );
}
