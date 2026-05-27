import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, Mail, Phone, Linkedin, Github, FileText, Award, MapPin, CheckCircle } from "lucide-react";
import { PROJECTS } from "../data";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ===================================
// CV CONFIGURATION (LOCAL FILE PATH)
// To link a real PDF or other document format, place your resume inside 
// the public directory (e.g., /public/Bhavishya_Jakhar_Resume.pdf)
// and define the file path below. You can easily update this string!
// ===================================
const CV_FILE_PATH = "/Bhavishya_Jakhar_Resume.pdf";

export default function CVModal({ isOpen, onClose }: CVModalProps) {

  const handleDownloadCV = () => {
    // Open/download the CV file defined in CV_FILE_PATH constant above
    const link = document.createElement("a");
    link.href = CV_FILE_PATH;
    link.download = "Bhavishya_Jakhar_Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/95 backdrop-blur-md">
          {/* Modal Overlay Backing Close */}
          <div className="absolute inset-0 cursor-default" onClick={onClose} />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative bg-[#080808] border border-neutral-900 w-full max-w-4xl h-[90vh] flex flex-col shadow-[0_0_50px_rgba(255,0,85,0.15)] z-10 rounded-none overflow-hidden"
          >
            
            {/* Header / Actions bar */}
            <div className="flex items-center justify-between px-6 py-4 bg-neutral-950 border-b border-neutral-900">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-[#ff0055]" />
                <div>
                  <h3 className="font-serif font-black italic text-sm tracking-widest text-[#ff0055] uppercase">
                    SEC_CORE // DIGITAL CV MODULE
                  </h3>
                  <p className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">
                    Verifiable Academic & Threat Experience Node
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDownloadCV}
                  id="cv-btn-download"
                  title="Download / Open Local CV PDF"
                  className="bg-[#ff0055] hover:bg-rose-600 text-white p-2.5 rounded-none transition cursor-pointer pointer-events-auto flex items-center gap-1.5 font-mono text-[9.5px] uppercase font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </button>

                <button
                  onClick={onClose}
                  id="cv-btn-close"
                  className="p-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer rounded-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Printable Document Viewport */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-[#040404]">
              
              {/* This is the high-fidelity beautifully designed CV card area */}
              <div 
                id="printable-cv-area"
                className="bg-[#090909] border border-neutral-900 p-8 sm:p-12 w-full mx-auto shadow-2xl relative text-neutral-200"
              >
                {/* Visual grid paper styling for preview background */}
                <div className="absolute inset-0 opacity-[0.015] pointer-events-none select-none bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:25px_25px]" />
                
                {/* Diagonal Accent Ribbon (Top corner) */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent via-transparent to-[#ff0055]/10 pointer-events-none select-none rounded-none" />

                {/* CV HEAD SECTION */}
                <div className="border-b-2 border-[#ff0055] pb-8 mb-8 relative z-10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      <span className="font-mono text-[9px] text-[#ff0055] uppercase tracking-[0.35em] block font-extrabold mb-1.5">
                        SECURITY RESEARCHER & DESIGNER
                      </span>
                      <h1 className="text-3xl sm:text-4xl font-serif font-black italic tracking-wide text-white">
                        BHAVISHYA JAKHAR
                      </h1>
                      <div className="text-xs text-neutral-400 font-mono tracking-wider mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#ff0055]/70" />
                        <span>Delhi, India</span>
                        <span className="text-neutral-700 mx-1">•</span>
                        <span className="text-[#ff0055] font-black animate-pulse">●</span>
                        <span>Lysandra Intern Node</span>
                      </div>
                    </div>

                    {/* Metadata Contacts column */}
                    <div className="flex flex-col gap-1.5 text-xs font-mono text-neutral-300 md:items-end">
                      <a href="mailto:bhavishya1844@gmail.com" className="hover:text-[#ff0055] flex items-center gap-2 transition">
                        <Mail className="w-3.5 h-3.5 text-[#ff0055]" />
                        <span>bhavishya1844@gmail.com</span>
                      </a>
                      <a href="tel:+918279218520" className="hover:text-[#ff0055] flex items-center gap-2 transition">
                        <Phone className="w-3.5 h-3.5 text-[#ff0055]/70" />
                        <span>+91-8279218520</span>
                      </a>
                      <div className="flex gap-3 mt-1.5">
                        <a href="https://www.linkedin.com/in/bhavishya-jakhar-67a452322/" target="_blank" rel="noreferrer" className="p-1 px-2.5 bg-neutral-950 border border-neutral-800 text-[10px] uppercase font-bold hover:border-[#ff0055] hover:text-white transition flex items-center gap-1.5">
                          <Linkedin className="w-3 h-3 text-[#ff0055]" />
                          <span>Linkedin</span>
                        </a>
                        <a href="https://github.com/Bhavi0-0" target="_blank" rel="noreferrer" className="p-1 px-2.5 bg-neutral-950 border border-neutral-800 text-[10px] uppercase font-bold hover:border-[#ff0055] hover:text-white transition flex items-center gap-1.5">
                          <Github className="w-3 h-3 text-neutral-400" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CV BODY GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 text-xs sm:text-sm">
                  
                  {/* LEFT GRID: CORE SUMMARY, EXPERIENCES, EDUCATION */}
                  <div className="lg:col-span-8 space-y-8">
                    
                    {/* Summary Module */}
                    <div className="space-y-3">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Professional Summary
                      </h3>
                      <p className="text-neutral-400 leading-relaxed font-sans">
                        Computer Science undergraduate with a deep-seated analytical passion for cybersecurity architectures, parallel optimization, and cryptographic math. Recently selected to serve as a Cybersecurity Analyst Intern at Lysandra Group under the Founder's Division. Possesses a versatile design toolkit, working quickly across complex protocol stacks, UI layouts, and automated shell verification systems.
                      </p>
                    </div>

                    {/* Timeline Experience Module */}
                    <div className="space-y-5">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Professional Practice
                      </h3>
                      
                      <div className="relative border-l border-neutral-800 pl-6 ml-3 space-y-6">
                        {/* Lysandra Node */}
                        <div className="relative">
                          <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-none bg-[#ff0055] ring-4 ring-[#ff0055]/20 animate-pulse" />
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                              <div>
                                <h4 className="font-sans font-bold text-sm text-white uppercase">Cybersecurity Analyst Intern</h4>
                                <span className="font-mono text-[10px] text-[#ff0055] tracking-widest uppercase font-semibold">Lysandra Group // Founder's Division</span>
                              </div>
                              <span className="font-mono text-[10px] text-neutral-400 bg-neutral-950 px-2 py-0.5 border border-neutral-900">
                                June 2026 – August 2026
                              </span>
                            </div>
                            <ul className="space-y-2 text-neutral-400 mt-3 pl-1 font-sans">
                              <li className="flex gap-2 leading-relaxed">
                                <span className="text-[#ff0055] font-black select-none">✦</span>
                                <span>Secured critical entry-points, supporting ongoing threat research, structural vulnerability tracking, and compliance checks.</span>
                              </li>
                              <li className="flex gap-2 leading-relaxed">
                                <span className="text-[#ff0055] font-black select-none">✦</span>
                                <span>Collaborated directly within internal agile groups on technical logs, analytical threat maps, and database reviews.</span>
                              </li>
                              <li className="flex gap-2 leading-relaxed">
                                <span className="text-[#ff0055] font-black select-none">✦</span>
                                <span>Built and maintained secure technical documentations, summarizing security reports, patch procedures, and routing vulnerabilities.</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Education Core Segment */}
                    <div className="space-y-5">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Academic Pedigree
                      </h3>

                      <div className="relative border-l border-neutral-800 pl-6 ml-3 space-y-6">
                        {/* Bennett Univ */}
                        <div className="relative">
                          <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-none bg-[#ff0055]/70" />
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                              <div>
                                <h4 className="font-sans font-bold text-sm text-white uppercase">B.Tech – Computer Science Engineering</h4>
                                <span className="font-mono text-[10px] text-[#ff0055] tracking-widest uppercase font-semibold">Bennett University</span>
                              </div>
                              <span className="font-mono text-[10px] text-neutral-400 bg-neutral-950 px-2 py-0.5 border border-neutral-900">
                                Expected Graduation: 2028
                              </span>
                            </div>
                            <p className="text-neutral-400 font-sans mt-2">
                              Concentrated studying in Computer Networks, Operating System kernels, advanced Data Structures, and Cybersecurity Fundamentals. Active explorer in the university hackathons and cyber research guilds.
                            </p>
                          </div>
                        </div>

                        {/* Class XII */}
                        <div className="relative">
                          <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-none bg-neutral-850 border border-neutral-700" />
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                              <div>
                                <h4 className="font-sans font-bold text-sm text-white uppercase">Class XII (CBSE)</h4>
                                <span className="font-mono text-[10px] text-neutral-500 tracking-widest uppercase font-semibold">Maheshwari Public School, Jaipur</span>
                              </div>
                              <span className="font-mono text-[10px] text-[#ff0055] bg-[#ff0055]/5 border border-[#ff0055]/20 px-2 py-0.5 font-bold">
                                85.2% Score
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Class X */}
                        <div className="relative">
                          <span className="absolute -left-[30px] top-1.5 w-3 h-3 rounded-none bg-neutral-850 border border-neutral-700" />
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                              <div>
                                <h4 className="font-sans font-bold text-sm text-white uppercase">Class X (CBSE)</h4>
                                <span className="font-mono text-[10px] text-neutral-500 tracking-widest uppercase font-semibold">Maheshwari Public School, Jaipur</span>
                              </div>
                              <span className="font-mono text-[10px] text-[#ff0055] bg-[#ff0055]/5 border border-[#ff0055]/20 px-2 py-0.5 font-bold">
                                88.4% Score
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* RIGHT GRID: TECHNICAL MATRIX, PROJECTS BADGES */}
                  <div className="lg:col-span-4 space-y-8">
                    
                    {/* Technical Matrix Panel */}
                    <div className="space-y-4">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Technical Matrix
                      </h3>
                      
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Cybersecurity Fundamentals",
                          "Networking Basics",
                          "Operating Systems",
                          "Data Structures & Algorithms",
                          "Python Development",
                          "Java Development",
                          "C/C++ Systems Code",
                          "Relational Databases",
                          "Analytical Thinking",
                          "Microsoft Excel",
                          "Parallel Multithreading",
                          "Vulnerability Assessment"
                        ].map((skill) => (
                          <span 
                            key={skill} 
                            className="bg-neutral-950 border border-neutral-800 text-neutral-300 font-mono text-[9px] px-2.5 py-1 uppercase rounded-none hover:border-[#ff0055] transition duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Certifications Block */}
                    <div className="space-y-4">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Credentials
                      </h3>

                      <div className="space-y-3.5">
                        {[
                          { title: "Introduction to Cybersecurity Essentials", issuer: "IBM", year: 2026 },
                          { title: "Bits & Bytes of Computer Networking", issuer: "Google", year: 2026 },
                          { title: "Introduction to Microprocessors", issuer: "Arm", year: 2026 },
                          { title: "Operating Systems of Power Users", issuer: "Google", year: 2026 },
                          { title: "Entrepreneurship I: Foundations", issuer: "UIUC", year: 2025 }
                        ].map((cert, idx) => (
                          <div key={idx} className="bg-neutral-950 border border-neutral-900 p-3 flex items-start gap-2.5">
                            <Award className="w-4 h-4 text-[#ff0055] shrink-0 mt-0.5" />
                            <div>
                              <h5 className="font-sans font-bold text-neutral-200 leading-snug">{cert.title}</h5>
                              <div className="flex justify-between items-center text-[8.5px] font-mono text-neutral-500 mt-1 uppercase">
                                <span>{cert.issuer}</span>
                                <span>{cert.year}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Leadership & Extra Node */}
                    <div className="space-y-4">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Leadership & Extra
                      </h3>

                      <ul className="space-y-3 font-sans text-xs text-neutral-400">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle className="w-4 h-4 text-[#ff0055] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-white block">Design Head</span>
                            <span className="font-mono text-[9px] text-neutral-500">Alt Reality Club</span>
                          </div>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle className="w-4 h-4 text-neutral-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-white block">State-Level Handball Player</span>
                            <span className="font-mono text-[9px] text-neutral-500">Athletics Council (Rajasthan)</span>
                          </div>
                        </li>
                      </ul>
                    </div>

                    {/* Languages & Interests */}
                    <div className="space-y-4">
                      <h3 className="font-serif font-black italic text-base text-white border-b border-neutral-800 pb-1.5 tracking-wide flex items-center gap-2">
                        <span className="w-1.5 h-4 bg-[#ff0055] inline-block" />
                        Languages
                      </h3>
                      <div className="font-mono text-[10px] text-neutral-400 flex gap-4 uppercase bg-neutral-950 p-2 px-3 border border-neutral-900 justify-around">
                        <span>English // Professional</span>
                        <span className="text-neutral-700">|</span>
                        <span>Hindi // Native</span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* CV PROJECTS OVERVIEW FOOTER INSIDE AREA */}
                <div className="border-t border-neutral-800 pt-8 mt-10 text-xs">
                  <h4 className="font-serif font-black italic text-xs uppercase tracking-widest text-white mb-4">
                    Active Architecture Benchmarks // Major Core Projects
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
                    {PROJECTS.map((proj, pIdx) => (
                      <div key={pIdx} className="bg-neutral-950 border border-neutral-900 p-4">
                        <h5 className="font-bold text-[#ff0055] text-[11px] uppercase mb-1">{proj.title}</h5>
                        <p className="text-neutral-500 text-[10px] leading-normal font-sans mb-3">{proj.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {proj.tech.slice(0, 3).map((tg) => (
                            <span key={tg} className="text-[7.5px] border border-neutral-850 px-1 bg-neutral-900 text-neutral-400">
                              {tg}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Document authenticity validation node */}
                <div className="mt-8 pt-4 border-t border-dashed border-neutral-900 flex justify-between items-center font-mono text-[7px] text-neutral-600 uppercase tracking-widest">
                  <span>SHA_256: 3F9E12D4C828198BB13FFEA247...</span>
                  <span>Verifiable Reference: BHAVI-2026-CV-01</span>
                </div>

              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
