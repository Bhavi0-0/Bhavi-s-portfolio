import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { EXPERIENCES, EDUCATION } from "../data";

export default function Experience() {
  const [journeyType, setJourneyType] = useState<"work" | "education">("work");

  return (
    <section id="journey-section" className="relative py-24 px-6 bg-[#0a0a0a] border-t border-[#1a1a1a] overflow-hidden">
      
      {/* 8-Point Star Graphic Background Sticker */}
      <div className="absolute right-4 sm:right-10 top-24 z-0 text-[#ff0055]/10 drop-shadow-lg pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-28 h-28 animate-[spin_30s_linear_infinite]">
          <path d="M 50 0 L 58 38 L 96 20 L 68 46 L 100 50 L 68 54 L 96 80 L 58 62 L 50 100 L 42 62 L 4 80 L 32 54 L 0 50 L 32 46 L 4 20 L 42 38 Z" />
        </svg>
      </div>

      {/* Rotating stamp top-left side */}
      <div className="absolute left-[-40px] top-40 z-0 opacity-15 pointer-events-none select-none hidden md:block">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative w-44 h-44"
        >
          <svg className="w-full h-full text-[#ff0055]" viewBox="0 0 100 100">
            <defs>
              <path
                id="textRingExp"
                d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              />
            </defs>
            <text className="font-mono text-[7px] tracking-[4.5px] uppercase fill-current font-bold">
              <textPath xlinkHref="#textRingExp">
                VERIFIED TIMELINE ENTRY • CHRONO NODE • SECURE LOG • 
              </textPath>
            </text>
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="text-[10px] tracking-[0.4em] font-mono font-bold uppercase text-[#888] mb-2 block">
            02 / TIMELINE & LOGS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#f2f2f2] tracking-wide flex items-center justify-center gap-3">
            Background & Milestones
          </h2>
          <p className="text-[#737373] mt-2.5 text-xs sm:text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Review professional military-grade cyber analysis, creative art direction terms, and educational pathways.
          </p>

          {/* Luxury-grade editorial selector tabs */}
          <div className="inline-flex p-1 bg-[#111] border border-[#1a1a1a] rounded-none mt-8">
            <button
              id="toggle-work-btn"
              onClick={() => setJourneyType("work")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-none text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                journeyType === "work"
                  ? "bg-[#ff0055] text-white font-serif italic shadow-sm"
                  : "text-[#737373] hover:text-[#f2f2f2]"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Sec Portfolios
            </button>
            <button
              id="toggle-edu-btn"
              onClick={() => setJourneyType("education")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-none text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                journeyType === "education"
                  ? "bg-[#ff0055] text-white font-serif italic shadow-sm"
                  : "text-[#737373] hover:text-[#f2f2f2]"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Academic Node
            </button>
          </div>
        </div>

        {/* Timeline block with thin refined vertical dividers */}
        <div className="max-w-3xl mx-auto relative border-l border-[#1a1a1a] pl-6 sm:pl-10 ml-4 pb-4">
          <AnimatePresence mode="wait">
            {journeyType === "work" ? (
              <motion.div
                key="work-timeline"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {EXPERIENCES.map((exp, idx) => (
                  <div key={idx} className="relative group" id={`exp-node-${idx}`}>
                    {/* timeline node icon */}
                    <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 p-1 bg-[#0a0a0a] border border-[#ff0055]/40 rounded-none text-[#ff0055] group-hover:border-[#ff0055] group-hover:text-white transition-colors z-10">
                      <Briefcase className="w-3.5 h-3.5" />
                    </span>

                    {/* Card */}
                    <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-none p-6 sm:p-8 hover:border-[#ff0055]/30 transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-base sm:text-lg font-serif font-bold text-[#f2f2f2] leading-tight tracking-wide">{exp.role}</h3>
                          <p className="text-xs font-mono tracking-widest uppercase text-[#ff0055] mt-1.5">{exp.company}</p>
                        </div>
                        <div className="flex flex-col sm:items-end text-[10px] text-[#525252] font-mono space-y-1">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Calendar className="w-3 h-3 text-[#ff0055]/60" />
                            {exp.duration}
                          </span>
                          <span className="flex items-center gap-1.5 uppercase">
                            <MapPin className="w-3 h-3 text-neutral-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Summary list with dash indicator */}
                      <ul className="space-y-2.5 mt-5 border-t border-[#1a1a1a]/60 pt-4">
                        {exp.bullets.map((b, bulletIdx) => (
                          <li key={bulletIdx} className="flex gap-2.5 text-xs sm:text-sm text-[#a3a3a3] leading-relaxed">
                            <span className="text-[#ff0055] select-none font-black">✦</span>
                            <span className="font-sans">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education-timeline"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="relative group" id={`edu-node-${idx}`}>
                    {/* timeline node icon */}
                    <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 p-1 bg-[#0a0a0a] border border-[#ff0055]/40 rounded-none text-[#ff0055] group-hover:border-[#ff0055] group-hover:text-white transition-colors z-10">
                      <GraduationCap className="w-3.5 h-3.5" />
                    </span>

                    {/* Card */}
                    <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-none p-6 sm:p-8 hover:border-[#ff0055]/30 transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-base sm:text-lg font-serif font-bold text-[#f2f2f2] leading-tight tracking-wide">{edu.degree}</h3>
                          <p className="text-xs font-mono tracking-widest uppercase text-[#ff0055] mt-1.5">{edu.institution}</p>
                        </div>
                        <div className="flex flex-col sm:items-end text-[10px] text-[#525252] font-mono space-y-1">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Calendar className="w-3 h-3 text-[#ff0055]/60" />
                            {edu.duration}
                          </span>
                          <span className="flex items-center gap-1.5 uppercase">
                            <MapPin className="w-3 h-3 text-neutral-500" />
                            {edu.location}
                          </span>
                        </div>
                      </div>

                      {edu.details && (
                        <p className="text-xs sm:text-sm text-[#a3a3a3] mt-4 leading-relaxed border-t border-[#1a1a1a] pt-4 font-sans">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
