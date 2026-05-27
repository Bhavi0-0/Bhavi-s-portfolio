import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  originalAlpha: number;
  symbol?: string;
  colorOverride?: string;
}

export default function CustomCursor() {
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [hoveredType, setHoveredType] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  // Raw cursor position motion values for layout
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Ticker coordinates to trigger re-renders only for text readout
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // Spring options for physical lag matches the cursor trailing ring
  const springConfig = { damping: 30, stiffness: 240, mass: 0.5 };
  const lagX = useSpring(cursorX, springConfig);
  const lagY = useSpring(cursorY, springConfig);

  // References for drawing custom interactive background grids
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, isActive: false });
  const particlesRef = useRef<Particle[]>([]);

  // Scroll delta tracking for full screen distortion of elements on transition
  const lastScrollY = useRef(0);
  const scrollSpeed = useRef(0);

  useEffect(() => {
    // Set initial scroll ref
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      lastScrollY.current = currentScrollY;
      
      // Drive scroll speed distortion accumulator
      scrollSpeed.current += delta * 0.95;
    };

    // Coordinate tracking
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
      
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isActive = true;

      if (hidden) setHidden(false);
      setRotation((e.clientX + e.clientY) * 0.12);
    };

    const handleMouseLeave = () => {
      setHidden(true);
      mouseRef.current.isActive = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      setClicked(true);

      // Interactive shockwave burst at mouse origin on canvas
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      particlesRef.current.forEach((p) => {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 280) {
          const force = (280 - dist) / 280;
          p.vx += (dx / dist) * force * 16;
          p.vy += (dy / dist) * force * 16;
        }
      });
    };

    const handleMouseUp = () => setClicked(false);

    // Filter clickable elements for interactive hover scaling
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isClickable = 
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA";

      if (isClickable) {
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
          setHoveredType("text");
        } else {
          setHoveredType("clickable");
        }
      } else {
        setHoveredType(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    document.documentElement.classList.add("lg:cursor-none");

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.classList.remove("lg:cursor-none");
    };
  }, [cursorX, cursorY, hidden]);

  // Handle high performance magnetic background Canvas particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let sweepY = 0;

    interface DigitalColumn {
      x: number;
      y: number;
      speed: number;
      chars: string[];
      size: number;
      opacity: number;
      lastUpdate: number;
    }

    const columns: DigitalColumn[] = [];

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      initParticles();
      initColumns();
    };

    const initColumns = () => {
      columns.length = 0;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const columnSpacing = 28; // Spacing between streaming columns
      const count = Math.ceil(w / columnSpacing);
      const hexChars = ["0", "1", "x", "f", "9", "4", "3", "7", "8", "a", "d", "e", "s", "y", "o", "k"];
      const securitySnips = ["SEC", "SYS", "NET", "OK", "01", "FF", "PY", "BAT", "SH", "C++", "JV", "PYTHON"];

      for (let i = 0; i < count; i++) {
        const chars: string[] = [];
        const length = Math.floor(Math.random() * 6) + 4;
        for (let j = 0; j < length; j++) {
          chars.push(Math.random() < 0.2 ? securitySnips[Math.floor(Math.random() * securitySnips.length)] : hexChars[Math.floor(Math.random() * hexChars.length)].toUpperCase());
        }

        columns.push({
          x: i * columnSpacing + (Math.random() * 8 - 4),
          y: Math.random() * -h - 150,
          speed: Math.random() * 0.75 + 0.35,
          chars,
          size: Math.floor(Math.random() * 3) + 7,
          opacity: Math.random() * 0.12 + 0.03,
          lastUpdate: Date.now() + Math.random() * 1000
        });
      }
    };

    const initParticles = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const particleCount = Math.floor((w * h) / 18000); // Optimized for ultra-high FPS
      const tempArray: Particle[] = [];

      const codeSnippets = [
        "01", "10", "0xBC", "0x3F", "SYS_OK", "NODE_ACTIVE", "E2", "C++", "JAVA", "PYTHON",
        "PORT//3000", "OS_LOAD", "IP_STB", "HANDSHAKE", "INTEGRITY", "BJ//SEC", "SECURE", "0x7F"
      ];

      for (let i = 0; i < particleCount; i++) {
        const alpha = Math.random() * 0.22 + 0.06;
        const isSymbol = Math.random() < 0.22;
        const symbolStr = isSymbol ? codeSnippets[Math.floor(Math.random() * codeSnippets.length)] : undefined;
        const colorOverride = symbolStr 
          ? (Math.random() < 0.4 ? "rgba(255, 255, 255, 0.08)" : `rgba(255, 0, 85, ${alpha * 1.3})`)
          : undefined;

        tempArray.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25 + (isSymbol ? 0.08 : 0),
          radius: isSymbol ? Math.random() * 1.1 + 0.7 : Math.random() * 1.2 + 0.3,
          alpha: alpha,
          originalAlpha: alpha,
          symbol: symbolStr,
          colorOverride: colorOverride
        });
      }
      particlesRef.current = tempArray;
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const mVal = mouseRef.current;
      const particles = particlesRef.current;
      const now = Date.now();

      // 1. Draw smooth falling code/hacker columns (silky, lightweight, no nested calculations!)
      columns.forEach((c) => {
        c.y += c.speed;
        
        if (c.y > h + 150) {
          c.y = -150 - Math.random() * 100;
          c.speed = Math.random() * 0.75 + 0.35;
        }

        if (now - c.lastUpdate > 450) {
          const idx = Math.floor(Math.random() * c.chars.length);
          const hexChars = ["0", "1", "x", "f", "9", "4", "3", "7", "8", "a", "d", "e", "s", "y", "o", "k"];
          const securitySnips = ["SEC", "SYS", "NET", "OK", "01", "FF", "PY", "BAT", "PYTHON"];
          c.chars[idx] = Math.random() < 0.2 ? securitySnips[Math.floor(Math.random() * securitySnips.length)] : hexChars[Math.floor(Math.random() * hexChars.length)].toUpperCase();
          c.lastUpdate = now;
        }

        ctx.font = `${c.size}px "JetBrains Mono", monospace`;
        c.chars.forEach((char, chIdx) => {
          const cy = c.y + chIdx * 14;
          if (cy >= 0 && cy <= h) {
            const isHead = chIdx === c.chars.length - 1;
            const charOpacity = isHead ? c.opacity * 2.2 : c.opacity * (chIdx / c.chars.length);
            
            ctx.fillStyle = isHead 
              ? `rgba(255, 255, 255, ${charOpacity * 1.3})` 
              : `rgba(255, 0, 85, ${charOpacity})`;
              
            ctx.fillText(char, c.x, cy);
          }
        });
      });

      // 2. Beautiful CRT holographic scanning sweep line
      sweepY += 0.8;
      if (sweepY > h) sweepY = 0;
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 0, 85, 0.02)";
      ctx.lineWidth = 1;
      ctx.moveTo(0, sweepY);
      ctx.lineTo(w, sweepY);
      ctx.stroke();

      let sweep2 = (sweepY + h / 2) % h;
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 0, 85, 0.01)";
      ctx.lineWidth = 0.5;
      ctx.moveTo(0, sweep2);
      ctx.lineTo(w, sweep2);
      ctx.stroke();

      // Exponential decay of scroll speed distortion
      scrollSpeed.current *= 0.88;

      // 3. Process constellation particles
      particles.forEach((p, idx) => {
        p.vx *= 0.93;
        p.vy *= 0.93;

        p.vx += (Math.random() - 0.5) * 0.04;
        p.vy += (Math.random() - 0.5) * 0.04;

        const scrollDraft = -scrollSpeed.current * 0.05 * (p.radius * 0.8);
        p.vy += scrollDraft;

        p.x += p.vx;
        p.y += p.vy;

        p.vy *= 0.90;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 15) {
          p.vx = (p.vx / speed) * 15;
          p.vy = (p.vy / speed) * 15;
        }

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        if (mVal.isActive) {
          const dx = mVal.x - p.x;
          const dy = mVal.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influenceRadius = 160;

          if (dist < influenceRadius) {
            const attractionForce = (influenceRadius - dist) / influenceRadius;
            p.vx += (dx / dist) * attractionForce * 0.15;
            p.vy += (dy / dist) * attractionForce * 0.15;
            p.alpha = Math.min(1, p.originalAlpha + attractionForce * 0.65);
          } else {
            p.alpha = Math.max(p.originalAlpha, p.alpha - 0.05);
          }
        } else {
          p.alpha = Math.max(p.originalAlpha, p.alpha - 0.05);
        }

        const combinedY = p.vy;
        const stretchAmount = Math.abs(combinedY) * 2.0;

        if (p.symbol) {
          ctx.font = `bold ${7 + p.radius * 2}px "JetBrains Mono", monospace`;
          ctx.fillStyle = p.colorOverride || `rgba(255, 0, 85, ${p.alpha})`;
          ctx.fillText(p.symbol, p.x, p.y);
        } else if (stretchAmount > 1.0) {
          const fadeMultiplier = Math.min(1.0, stretchAmount / 8);
          ctx.strokeStyle = `rgba(255, 0, 85, ${p.alpha * (0.3 + fadeMultiplier * 0.7)})`;
          ctx.lineWidth = p.radius * (1 + stretchAmount * 0.06);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 0.8, p.y + combinedY * 2.2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(255, 0, 85, ${p.alpha})`; 
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (p.alpha > 0.55 ? 1.3 : 1), 0, Math.PI * 2);
          ctx.fill();
        }

        if (mVal.isActive) {
          const dxMouse = mVal.x - p.x;
          const dyMouse = mVal.y - p.y;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

          if (distMouse < 110) {
            ctx.strokeStyle = `rgba(255, 10, 85, ${(110 - distMouse) / 110 * 0.14})`;
            ctx.lineWidth = 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mVal.x, mVal.y);
            ctx.stroke();
          }
        }

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 75) {
            const linkStrength = (75 - dist) / 75 * 0.06;
            ctx.strokeStyle = `rgba(255, 0, 85, ${linkStrength})`;
            ctx.lineWidth = 0.3;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Dynamic Background Canvas Element */}
      <canvas
        id="cyber-matrix-canvas"
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen bg-transparent"
        style={{ contentVisibility: "auto" }}
      />

      {/* Cybernetic Geometric Cursor Interface Overlay in Neon Pink */}
      {!hidden && (
        <div className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block overflow-hidden">
          
          {/* 1. Outer Tech Framing Bracket (Diamond tracking cursor coordinates in Pink-Red) */}
          <motion.div
            className="absolute w-12 h-12 border border-[#ff0055]/30 flex items-center justify-center mix-blend-screen"
            style={{
              x: lagX,
              y: lagY,
              translateX: "-50%",
              translateY: "-50%",
              rotate: rotation,
            }}
            animate={{
              scale: clicked ? 0.75 : hoveredType === "clickable" ? 1.5 : hoveredType === "text" ? 0.45 : 1,
              borderColor: hoveredType === "clickable" ? "rgba(255, 0, 85, 0.95)" : "rgba(255, 0, 85, 0.35)",
              borderWidth: "1.5px",
            }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
          >
            {/* Minimalist target bracket ticks */}
            <div className="absolute w-1.5 h-1.5 bg-[#ff0055] -top-[1.5px] -left-[1.5px] rounded-none"></div>
            <div className="absolute w-1.5 h-1.5 bg-[#ff0055] -bottom-[1.5px] -right-[1.5px] rounded-none"></div>
          </motion.div>

          {/* 2. Concentric Geometric Reticle Ring */}
          <motion.div
            className="absolute w-8 h-8 rounded-full border border-dashed border-[#ff0055]/40 mix-blend-difference"
            style={{
              x: lagX,
              y: lagY,
              translateX: "-50%",
              translateY: "-50%",
              rotate: -rotation * 0.5,
            }}
            animate={{
              scale: clicked ? 0.6 : hoveredType === "clickable" ? 1.3 : hoveredType === "text" ? 0.35 : 1,
              borderColor: hoveredType === "clickable" ? "#ff0055" : "rgba(255, 0, 85, 0.45)",
            }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          />

          {/* 3. Center Target Pin with glowing aura */}
          <motion.div
            className="absolute w-1.5 h-1.5 bg-[#ff0055] rounded-none shadow-[0_0_8px_rgba(255,0,85,0.8)]"
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              scale: clicked ? 1.8 : hoveredType === "clickable" ? 0.4 : hoveredType === "text" ? 2.5 : 1,
              backgroundColor: hoveredType === "clickable" ? "#ffffff" : "#ff0055",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
          />

          {/* 4. Connected Real-Time Monospace Coordinate Ticker Tag */}
          <motion.div
            className="absolute flex items-center space-x-1.5 px-2 py-0.5 bg-[#0e0e0e]/95 border border-[#1a1a1a] shadow-xl text-[7.5px] font-mono tracking-widest text-[#ff0055] text-left scale-90"
            style={{
              x: cursorX,
              y: cursorY,
              // Offset tag coordinates to top right
              left: 18,
              top: -24,
            }}
            animate={{
              opacity: hoveredType === "clickable" ? 0.2 : 0.85,
            }}
          >
            <span className="text-[#525252] select-none font-bold">X</span>
            <span>{coords.x.toString().padStart(4, "0")}</span>
            <span className="text-[#333] select-none">//</span>
            <span className="text-[#525252] select-none font-bold">Y</span>
            <span>{coords.y.toString().padStart(4, "0")}</span>
          </motion.div>
        </div>
      )}
    </>
  );
}
