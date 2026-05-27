/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Splash from "./components/Splash";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import SprayParticles from "./components/SprayParticles";
import CVModal from "./components/CVModal";
import { PERSONAL_INFO, LANGUAGES } from "./data";
import { Brain, Star, Heart } from "lucide-react";

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2] font-sans selection:bg-[#ff0055]/30 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <SprayParticles />
      <Navbar onViewCV={() => setIsCVOpen(true)} />
      
      <main>
        {/* Editorial Splash Cover Page */}
        <Splash />

        {/* Intro */}
        <Hero onViewCV={() => setIsCVOpen(true)} />

        {/* Strengths Grid */}
        <section className="relative py-24 px-6 max-w-6xl mx-auto border-t border-[#1a1a1a] overflow-hidden">
          
          {/* Coordinates & Star background */}
          <div className="absolute right-4 top-12 z-0 opacity-15 pointer-events-none select-none">
            <svg viewBox="0 0 100 100" fill="currentColor" className="w-24 h-24 text-[#ff0055]">
              <path d="M 50 0 L 58 38 L 96 20 L 68 46 L 100 50 L 68 54 L 96 80 L 58 62 L 50 100 L 42 62 L 4 80 L 32 54 L 0 50 L 32 46 L 4 20 L 42 38 Z" />
            </svg>
          </div>

          <div className="absolute left-4 bottom-8 z-0 opacity-10 pointer-events-none select-none">
            <span className="font-mono text-[8px] text-neutral-600 uppercase tracking-widest block">
              SEC_COORD // [82.44° W, 12.19° N]
            </span>
          </div>

          <div className="relative z-10 mb-14">
            <div className="flex items-center space-x-3 mb-2">
              <span className="w-2 h-2 bg-[#ff0055] block animate-ping"></span>
              <span className="text-[10px] sm:text-xs tracking-[0.35em] font-mono font-bold uppercase text-[#ff0055]">
                01 / CORE DRIVERS & VECTORS
              </span>
            </div>
            <div className="relative inline-block">
              <h2 className="text-3xl sm:text-4xl font-serif font-black italic text-white tracking-wide">
                ANALYTICAL VECTOR LAB
              </h2>
              <div className="absolute -bottom-1 left-0 w-32 h-[3px] bg-[#ff0055]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {PERSONAL_INFO.strengths.map((str, idx) => (
              <div 
                key={idx} 
                id={`strength-card-${idx}`}
                className="bg-[#0b0b0b] border border-[#1a1a1a] hover:border-[#ff0055]/40 p-8 rounded-none flex items-start space-x-5 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Visual diagnostic stamp index at top-right */}
                <div className="absolute top-3 right-4 font-mono text-[7px] text-neutral-700 uppercase tracking-widest pointer-events-none">
                  INTELL // NODE_0{idx + 1}
                </div>

                {/* Corner accent ribbon under hover */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#ff0055] opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none rotate-45 translate-x-8 -translate-y-8" />

                <div className="p-3 bg-neutral-950 text-[#ff0055] border border-neutral-900 shrink-0 transition-colors duration-300 group-hover:border-[#ff0055]/20">
                  {idx === 0 ? <Brain className="w-5 h-5 opacity-90" /> : <Star className="w-5 h-5 opacity-90" />}
                </div>
                <div>
                  <h3 className="text-[#f2f2f2] tracking-wide font-sans font-semibold text-base sm:text-lg mb-2 group-hover:text-[#ff0055] transition-colors duration-200">{str.title}</h3>
                  <p className="text-[#a3a3a3] text-xs sm:text-sm leading-relaxed font-sans">{str.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <Experience />

        {/* Skills Matched View */}
        <Skills />

        {/* Projects Section */}
        <Projects />



        {/* Formal Contact Portals */}
        <Contact />
      </main>

      {/* Modern, Clean Footer */}
      <footer className="border-t border-[#1a1a1a] bg-[#0d0d0d] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left space-y-2">
            <span className="font-mono text-[10px] text-[#ff0055] uppercase tracking-[0.4em] block font-bold">BHAVISHYA JAKHAR // EDITION © 2026</span>
            <p className="text-xs text-[#666] font-sans">
              Computer Science & Cybersecurity Undergraduate. All rights reserved &copy; {new Date().getFullYear()}.
            </p>
          </div>

          {/* Languages breakdown from resume */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#a3a3a3]">
            {LANGUAGES.map((lang, idx) => (
              <div key={idx} className="flex items-center space-x-3 bg-[#111] border border-[#1a1a1a] px-4 py-2 hover:border-[#ff0055]/40 transition duration-200">
                <span className="font-mono text-[9px] text-[#888] uppercase tracking-[0.22em] font-medium">{lang.name}</span>
                <span className="font-serif italic text-xs text-[#f2f2f2]">{lang.proficiency}</span>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, dotIdx) => (
                    <span 
                      key={dotIdx} 
                      className={`w-1 h-1 rounded-none ${
                        dotIdx < lang.rating ? "bg-[#ff0055]" : "bg-[#2d2d2d]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>

      {/* Verifiable High Fidelity Digital CV overlay */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
}
