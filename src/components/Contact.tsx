import React from "react";
import { Mail, Phone, MapPin, Linkedin, ExternalLink } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Contact() {
  return (
    <section id="contact-section" className="relative py-20 px-6 bg-[#0a0a0a] border-t border-[#1a1a1a] overflow-hidden">
      
      {/* Absolute Hand-drawn Punk Details */}
      <div className="absolute right-4 top-2 z-0 opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#ff0055" strokeWidth="6" className="w-32 h-32 animate-[spin_50s_linear_infinite]">
          <path d="M 50 0 L 58 38 L 96 20 L 68 46 L 100 50 L 68 54 L 96 80 L 58 62 L 50 100 L 42 62 L 4 80 L 32 54 L 0 50 L 32 46 L 4 20 L 42 38 Z" />
        </svg>
      </div>

      <div className="absolute left-2 bottom-12 z-0 text-[#ff0055]/10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" className="w-24 h-24">
          <line x1="25" y1="30" x2="41" y2="46" />
          <line x1="41" y1="30" x2="25" y2="46" />
          <line x1="59" y1="30" x2="75" y2="46" />
          <line x1="75" y1="30" x2="59" y2="46" />
          <path d="M 25 65 Q 50 82 75 65" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="text-[10px] tracking-[0.4em] font-mono font-bold uppercase text-[#ff0055] mb-2 block">
            05 / CONTACT PORTALS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#f2f2f2] tracking-wide">
            Establish Personal Routing
          </h2>
          <p className="text-[#a3a3a3] mt-2.5 text-xs sm:text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Reach out through any of these verified communication channels to discuss collaborations, security audits, or inquiries.
          </p>
        </div>

        {/* Beautiful Grid of Direct Contact Portals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Email Card */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            id="contact-portal-email"
            className="flex items-center space-x-5 p-6 bg-[#0e0e0e] border border-[#1a1a1a] hover:border-[#ff0055]/60 hover:bg-[#111] transition-all duration-300 group pointer-events-auto cursor-pointer"
          >
            <div className="p-4 bg-[#111] border border-[#1a1a1a] text-neutral-400 group-hover:text-[#ff0055] group-hover:border-[#ff0055]/30 transition-all duration-300">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] text-[#525252] font-mono tracking-widest uppercase font-bold block">DIRECT EMAIL</span>
              <span className="text-sm sm:text-base font-semibold text-[#e5e5e5] mt-1 block group-hover:text-white transition-colors duration-200">
                {PERSONAL_INFO.email}
              </span>
            </div>
          </a>

          {/* Phone Card */}
          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            id="contact-portal-phone"
            className="flex items-center space-x-5 p-6 bg-[#0e0e0e] border border-[#1a1a1a] hover:border-[#ff0055]/60 hover:bg-[#111] transition-all duration-300 group pointer-events-auto cursor-pointer"
          >
            <div className="p-4 bg-[#111] border border-[#1a1a1a] text-neutral-400 group-hover:text-[#ff0055] group-hover:border-[#ff0055]/30 transition-all duration-300">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] text-[#525252] font-mono tracking-widest uppercase font-bold block">PHONE PORTAL</span>
              <span className="text-sm sm:text-base font-semibold text-[#e5e5e5] mt-1 block group-hover:text-white transition-colors duration-200">
                {PERSONAL_INFO.phone}
              </span>
            </div>
          </a>

          {/* Physical Address Card */}
          <div className="flex items-center space-x-5 p-6 bg-[#0e0e0e] border border-[#1a1a1a]">
            <div className="p-4 bg-[#111] border border-[#1a1a1a] text-[#ff0055]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] text-[#525252] font-mono tracking-widest uppercase font-bold block">LOCATION TARGET</span>
              <span className="text-sm sm:text-base font-semibold text-[#e5e5e5] mt-1 block">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            id="contact-portal-linkedin"
            className="flex items-center space-x-5 p-6 bg-[#0e0e0e] border border-[#1a1a1a] hover:border-[#ff0055]/60 hover:bg-[#111] transition-all duration-300 group pointer-events-auto cursor-pointer"
          >
            <div className="p-4 bg-[#111] border border-[#1a1a1a] text-neutral-400 group-hover:text-[#ff0055] group-hover:border-[#ff0055]/30 transition-all duration-300">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="flex-1 flex items-center justify-between">
              <div>
                <span className="text-[9px] text-[#525252] font-mono tracking-widest uppercase font-bold block">LINKEDIN MATRIX</span>
                <span className="text-sm sm:text-base font-semibold text-[#e5e5e5] group-hover:text-white mt-1 block">
                  Bhavishya Jakhar
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-neutral-600 group-hover:text-[#ff0055] transition-colors" />
            </div>
          </a>

        </div>

        {/* Professional summary Callout to replace the weird split space */}
        <div className="mt-8 p-6 bg-[#0b0b0b] border border-[#161616] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <span className="font-mono text-[8-px] text-[#ff0055] uppercase tracking-widest font-bold">AVAILABILITY BUFFER</span>
            <p className="text-xs text-neutral-400 font-sans">
              Currently accepting freelance opportunities, security consults, and open-source project contributions.
            </p>
          </div>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            id="contact-portal-cta"
            className="px-6 py-2.5 bg-[#ff0055] hover:bg-rose-600 text-white font-mono text-[10px] tracking-widest uppercase font-bold transition-colors pointer-events-auto cursor-pointer flex items-center gap-2"
          >
            Send Packet
            <Mail className="w-3 h-3 text-white" />
          </a>
        </div>

      </div>
    </section>
  );
}
