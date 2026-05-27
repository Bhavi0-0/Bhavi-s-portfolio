import { useState, useEffect } from "react";
import { Shield, Menu, X, Mail, Linkedin } from "lucide-react";
import { PERSONAL_INFO } from "../data";

interface NavbarProps {
  onViewCV: () => void;
}

export default function Navbar({ onViewCV }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal the premium navigation bar only after scrolling past the splash zone
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-[#050505]/95 backdrop-blur-md border-b border-[#1a1a1a]/80 py-4 opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 pointer-events-none -translate-y-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand logo in deep editorial design */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          className="flex flex-col shrink-0 cursor-pointer group"
        >
          <span className="text-[10px] tracking-[0.35em] font-mono font-bold text-[#888] group-hover:text-[#ff0055] transition duration-200">
            BJ // SECURITY
          </span>
          <span className="text-xs font-serif italic text-[#ff0055] tracking-wide font-bold">
            © 2026 Edition
          </span>
        </div>

        {/* Desktop navigation anchors with high letter spacing */}
        <div className="hidden md:flex items-center space-x-10">
          <button
            id="nav-link-timeline"
            onClick={() => scrollToSection("journey-section")}
            className="text-[#a3a3a3] hover:text-[#ff0055] text-[10px] font-bold uppercase tracking-[0.25em] transition duration-200 pointer-events-auto cursor-pointer"
          >
            Journey_Timeline
          </button>
          <button
            id="nav-link-skills"
            onClick={() => scrollToSection("skills-section")}
            className="text-[#a3a3a3] hover:text-[#ff0055] text-[10px] font-bold uppercase tracking-[0.25em] transition duration-200 pointer-events-auto cursor-pointer"
          >
            Technical_Matrix
          </button>
          <button
            id="nav-link-projects"
            onClick={() => scrollToSection("projects-section")}
            className="text-[#a3a3a3] hover:text-[#ff0055] text-[10px] font-bold uppercase tracking-[0.25em] transition duration-200 pointer-events-auto cursor-pointer"
          >
            Projects_Sandbox
          </button>
          <button
            id="nav-link-cv"
            onClick={onViewCV}
            className="text-[#ff0055] hover:text-white text-[10px] font-black uppercase tracking-[0.25em] transition duration-200 pointer-events-auto cursor-pointer border border-[#ff0055]/30 hover:border-[#ff0055] px-2 py-0.5 bg-[#ff0055]/5"
          >
            Verify_CV_Node
          </button>
          <button
            id="nav-link-contact"
            onClick={() => scrollToSection("contact-section")}
            className="text-[#a3a3a3] hover:text-[#ff0055] text-[10px] font-bold uppercase tracking-[0.25em] transition duration-200 pointer-events-auto cursor-pointer"
          >
            Contact_Channel
          </button>
        </div>

        {/* Desktop social hooks */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            id="nav-social-linkedin"
            className="p-2 text-[#737373] hover:text-[#ff0055] transition duration-200"
            title="LinkedIn Address"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            id="nav-social-email"
            className="p-2 text-[#737373] hover:text-[#ff0055] transition duration-200"
            title="SMTP Contact Link"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center md:hidden">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#a3a3a3] hover:text-white transition duration-200 pointer-events-auto cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-[#1a1a1a] py-6 px-6 space-y-4">
          <button
            id="mobile-nav-link-timeline"
            onClick={() => scrollToSection("journey-section")}
            className="block w-full text-left py-2 text-[#a3a3a3] hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#111] pointer-events-auto cursor-pointer"
          >
            JourneyTimeline
          </button>
          <button
            id="mobile-nav-link-skills"
            onClick={() => scrollToSection("skills-section")}
            className="block w-full text-left py-2 text-[#a3a3a3] hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#111] pointer-events-auto cursor-pointer"
          >
            TechnicalMatrix
          </button>
          <button
            id="mobile-nav-link-projects"
            onClick={() => {
              scrollToSection("projects-section");
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[#a3a3a3] hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#111] pointer-events-auto cursor-pointer"
          >
            ProjectsSandbox
          </button>
          <button
            id="mobile-nav-link-cv"
            onClick={() => {
              onViewCV();
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[#ff0055] hover:text-[#ff3377] text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#111] pointer-events-auto cursor-pointer"
          >
            VerifyCV_Node
          </button>
          <button
            id="mobile-nav-link-contact"
            onClick={() => {
              scrollToSection("contact-section");
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 text-[#a3a3a3] hover:text-white text-[10px] font-bold uppercase tracking-[0.2em] pointer-events-auto cursor-pointer"
          >
            ContactChannel
          </button>

          <div className="flex items-center space-x-4 pt-4 border-t border-[#1a1a1a]">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-1 text-[#737373] hover:text-white"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-1 text-[#737373] hover:text-white"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
