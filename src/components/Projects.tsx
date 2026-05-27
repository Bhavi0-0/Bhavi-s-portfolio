import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Terminal, Layers, Star, ArrowRight, ShieldCheck, Heart } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"all" | "cybersecurity" | "development" | "creative">("all");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === "all") return true;
    return p.category === activeTab;
  });

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="projects-section" className="relative py-24 px-6 overflow-hidden bg-[#050505] text-white border-t border-neutral-900">
      
      {/* Absolute Hand-drawn Punk Details (Doodles from front page replicated here) */}
      <div className="absolute right-8 top-12 z-0 opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#ff0055" strokeWidth="6" className="w-40 h-40">
          <circle cx="50" cy="50" r="40" strokeLinecap="round" strokeDasharray="10 15" />
          <path d="M 30 40 L 70 60 M 70 40 L 30 60" />
        </svg>
      </div>

      <div className="absolute left-6 bottom-8 z-0 opacity-15 pointer-events-none select-none">
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 100 100" fill="none" stroke="#ff0055" strokeWidth="7" className="w-24 h-24">
            <line x1="25" y1="30" x2="41" y2="46" />
            <line x1="41" y1="30" x2="25" y2="46" />
            <line x1="59" y1="30" x2="75" y2="46" />
            <line x1="75" y1="30" x2="59" y2="46" />
            <path d="M 25 65 Q 50 82 75 65" />
          </svg>
          <span className="font-graffiti text-[10px] text-white tracking-widest mt-2">D_STROYED</span>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto relative z-10">
        
        {/* Header Block with diagonal neon accents */}
        <div className="mb-14">
          <div className="flex items-center space-x-3 mb-2">
            <span className="w-2 h-2 bg-[#ff0055] block animate-ping"></span>
            <span className="text-[10px] sm:text-xs tracking-[0.35em] font-mono font-bold uppercase text-[#ff0055]">
              Vulnerability Sandbox / Core Builds
            </span>
          </div>
          
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-serif font-black italic text-white tracking-wide">
              PROJECTS <span className="text-[#ff0055] font-graffiti text-5xl not-italic ml-2 rotate-12 inline-block">PORT</span>
            </h2>
            <div className="absolute -bottom-2 left-0 w-32 h-[3px] bg-[#ff0055]" />
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap gap-3 mb-12">
          {(["all", "cybersecurity", "development", "creative"] as const).map((tab) => (
            <button
              key={tab}
              id={`project-tab-${tab}`}
              onClick={() => {
                setActiveTab(tab);
                setExpandedIndex(null);
              }}
              className={`px-5 py-2.5 rounded-none text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeTab === tab
                  ? "bg-[#ff0055] text-white font-serif italic shadow-[4px_4px_0_rgba(255,0,85,0.3)]"
                  : "bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-900 hover:border-[#ff0055]/50 hover:bg-[#0c0c0c]"
              }`}
            >
              {tab.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Projects Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, idx) => {
              const isExpanded = expandedIndex === idx;
              return (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                  className="bg-[#0b0b0b] border border-neutral-900 group hover:border-[#ff0055]/50 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Neon Top Accent Line */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-neutral-900 group-hover:bg-[#ff0055] transition-colors duration-300" />
                  
                  {/* Diagnostic Stamp top right */}
                  <div className="absolute top-3 right-4 font-mono text-[7px] text-neutral-600 uppercase tracking-widest pointer-events-none">
                    SYS // REF_VAL: 0x0{idx + 1}
                  </div>

                  {/* Corner diagonal caution tape ribbon on hover */}
                  <div className="absolute top-8 -right-12 w-32 bg-[#ff0055] text-[6.5px] font-mono tracking-widest font-black uppercase text-center py-0.5 rotate-45 select-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    ACTIVE MESH
                  </div>

                  {/* Card Main Body */}
                  <div className="p-6 sm:p-8 space-y-5">
                    
                    {/* Category badge & visual icon */}
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-neutral-950 border border-neutral-900 text-[#ff0055]">
                        {p.category === "cybersecurity" ? (
                          <Terminal className="w-3.5 h-3.5" />
                        ) : p.category === "development" ? (
                          <FolderGit2 className="w-3.5 h-3.5" />
                        ) : (
                          <Layers className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <span className="font-mono text-[8.5px] font-bold text-neutral-400 uppercase tracking-widest">
                        [{p.category}]
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-[#ff0055] transition-colors duration-300 leading-snug">
                      {p.title}
                    </h3>

                    {/* Long/Short description */}
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-sans">
                      {p.description}
                    </p>

                    {/* Technologies Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {p.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 bg-neutral-950 border border-neutral-900 text-[8.5px] font-mono text-neutral-400">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Expanding checklist section */}
                    <div className="pt-2">
                      <button
                        onClick={() => toggleExpand(idx)}
                        className="text-[9.5px] font-mono text-[#ff0055] font-black uppercase tracking-wider flex items-center gap-1.5 pointer-events-auto cursor-pointer focus:outline-none"
                      >
                        <span>{isExpanded ? "Hide Blueprint" : "Inspect Blueprint"}</span>
                        <ArrowRight className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`} />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mt-3 pt-3 border-t border-dashed border-neutral-900"
                          >
                            <ul className="space-y-2">
                              {p.features.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-neutral-400 leading-snug">
                                  <span className="text-[#ff0055] font-black shrink-0 mt-0.5">✦</span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>

                  {/* Card Bottom Panel */}
                  <div className="px-6 sm:px-8 py-4 bg-neutral-950 border-t border-neutral-900 flex justify-between items-center">
                    <span className="text-[7.5px] font-mono text-neutral-500 uppercase">
                      BUILD // COMPILED SECURE
                    </span>
                    
                    <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#ff0055]/80" />
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
