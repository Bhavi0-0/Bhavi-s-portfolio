import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Brain, Laptop, Settings, Award } from "lucide-react";
import { SKILLS } from "../data";
import { Skill } from "../types";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", "Cybersecurity", "Languages", "Core Tech", "Tools & Systems"];

  const filteredSkills = activeTab === "All"
    ? SKILLS
    : SKILLS.filter(s => s.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Cybersecurity":
        return <Shield className="w-4 h-4 text-[#f2f2f2]" />;
      case "Languages":
        return <Brain className="w-4 h-4 text-[#a3a3a3]" />;
      case "Core Tech":
        return <Laptop className="w-4 h-4 text-[#a3a3a3]" />;
      case "Tools & Systems":
        return <Settings className="w-4 h-4 text-[#a3a3a3]" />;
      default:
        return <Award className="w-4 h-4 text-[#a3a3a3]" />;
    }
  };

  return (
    <section id="skills-section" className="relative py-24 px-6 max-w-6xl mx-auto border-t border-[#1a1a1a] overflow-hidden">
      
      {/* Absolute Hand-drawn Punk Details */}
      <div className="absolute right-2 bottom-8 z-0 opacity-10 pointer-events-none select-none hidden lg:block">
        <svg viewBox="0 0 100 100" fill="none" stroke="#ff0055" strokeWidth="6" className="w-32 h-32">
          {/* Smiley Face Vector with Cross Eyes */}
          <line x1="25" y1="30" x2="41" y2="46" />
          <line x1="41" y1="30" x2="25" y2="46" />
          <line x1="59" y1="30" x2="75" y2="46" />
          <line x1="75" y1="30" x2="59" y2="46" />
          <path d="M 25 65 Q 50 82 75 65" />
        </svg>
      </div>

      <div className="absolute left-4 top-24 z-0 text-[#ff0055]/10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-20 h-20 animate-[spin_24s_linear_infinite]">
          <path d="M 50 0 L 58 38 L 96 20 L 68 46 L 100 50 L 68 54 L 96 80 L 58 62 L 50 100 L 42 62 L 4 80 L 32 54 L 0 50 L 32 46 L 4 20 L 42 38 Z" />
        </svg>
      </div>

      <div className="text-center mb-12 relative z-10">
        <span className="text-[10px] tracking-[0.4em] font-mono font-bold uppercase text-[#888] mb-2 block">
          03 / HARDWARE & HARDENING
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#f2f2f2] tracking-wide flex items-center justify-center gap-2">
          Technical Matrix & Assets
        </h2>
        <p className="text-[#737373] mt-2.5 text-xs sm:text-sm max-w-lg mx-auto font-sans leading-relaxed">
          Filter verified technical capabilities spanning defense administration, modern language stacks, and computing primitives.
        </p>
      </div>

      {/* filter tabs with sharp borders */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {categories.map((cat) => (
          <button
            id={`skill-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2 rounded-none text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
              activeTab === cat
                ? "bg-[#ff0055] text-white font-serif italic"
                : "bg-[#111] text-[#a3a3a3] hover:bg-[#1a1a1a] hover:text-[#f2f2f2] border border-[#1a1a1a]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* grid matching structural editorial style */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a1a1a] border border-[#1a1a1a]"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill: Skill) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              id={`skill-card-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
              key={skill.name}
              className="bg-[#0c0c0c] p-6 hover:bg-[#111] transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[9px] tracking-[0.2em] uppercase font-mono text-[#525252] block font-bold">
                    {skill.category}
                  </span>
                  <h3 className="text-[#f2f2f2] font-semibold text-sm sm:text-base tracking-wide mt-1">
                    {skill.name}
                  </h3>
                </div>
                <div className="p-1.5 bg-[#141414] border border-[#222] text-[#ff0055]">
                  {getCategoryIcon(skill.category)}
                </div>
              </div>

              {/* monochrome indicators */}
              <div className="mt-8">
                <div className="flex justify-between items-center text-[10px] text-[#525252] mb-2 font-mono uppercase tracking-wider font-bold">
                  <span>Capacity Index</span>
                  <span className="text-[#ff0055]">{skill.level * 20}%</span>
                </div>
                
                {/* visual bars matching print layouts */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, stepIdx) => (
                    <div
                      key={stepIdx}
                      className={`h-1.5 flex-1 rounded-none transition-all duration-500 ${
                        stepIdx < skill.level
                          ? "bg-[#ff0055]"
                          : "bg-[#1f1f1f]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
