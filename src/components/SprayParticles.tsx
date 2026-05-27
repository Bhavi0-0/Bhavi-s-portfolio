import React, { useEffect, useRef } from "react";

interface SprayParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  maxLife: number; // in frames
  life: number;
  color: string;
}

interface StaticNoiseGrain {
  x: number;
  y: number;
  originalX: number;
  originalY: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

export default function SprayParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, lastX: -1000, lastY: -1000, speed: 0 });
  const activeParticlesRef = useRef<SprayParticle[]>([]);
  const backgroundGrainsRef = useRef<StaticNoiseGrain[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      
      initBackgroundGrains();
    };

    // Initialize 200 tiny stable charcoal/accent grain splatters across the screen
    const initBackgroundGrains = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const grains: StaticNoiseGrain[] = [];
      const colors = [
        "rgba(255, 0, 85, 0.15)", // Pink-red
        "rgba(255, 0, 85, 0.08)", // Faded Pink-red
        "rgba(100, 100, 100, 0.11)", // Charcoal grey 1
        "rgba(160, 160, 160, 0.07)", // Medium ash
        "rgba(255, 255, 255, 0.05)" // Ultra subtle white dust
      ];

      for (let i = 0; i < 220; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        grains.push({
          x,
          y,
          originalX: x,
          originalY: y,
          vx: 0,
          vy: 0,
          // extremely fine spray dust radii
          radius: Math.random() < 0.75 ? Math.random() * 0.7 + 0.3 : Math.random() * 1.3 + 0.6,
          alpha: Math.random() * 0.4 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      backgroundGrainsRef.current = grains;
    };

    // Track mouse coordinates & calculate velocity to control spray size
    const handleMouseMove = (e: MouseEvent) => {
      const m = mouseRef.current;
      const currentX = e.clientX;
      const currentY = e.clientY;

      if (m.lastX !== -1000) {
        const dx = currentX - m.lastX;
        const dy = currentY - m.lastY;
        m.speed = Math.sqrt(dx * dx + dy * dy);

        // Dynamic spray paint generation when moving cursor!
        // The faster the cursor moves, the more subtle mist files generated
        const spawnCount = Math.min(6, Math.floor(m.speed / 4) + 1);
        
        for (let i = 0; i < spawnCount; i++) {
          // Spray nozzle spread offset
          const angle = Math.random() * Math.PI * 2;
          const spread = Math.random() * (12 + m.speed * 0.4);
          const px = currentX + Math.cos(angle) * spread;
          const py = currentY + Math.sin(angle) * spread;

          // Gentle outward dispersion velocity
          const pVelocity = Math.random() * 0.8 + 0.2;
          const vx = Math.cos(angle) * pVelocity + (Math.random() - 0.5) * 0.3;
          const vy = Math.sin(angle) * pVelocity - (Math.random() * 0.15 + 0.05); // drifts upwards slightly

          // Pick natural spray grain palette colors
          const rand = Math.random();
          let color = "rgba(255, 0, 85, 0.45)"; // default pink
          if (rand < 0.35) {
            color = "rgba(255, 255, 255, 0.28)"; 
          } else if (rand < 0.7) {
            color = "rgba(255, 0, 85, 0.6)"; 
          } else {
            color = "rgba(80, 80, 80, 0.3)";
          }

          activeParticlesRef.current.push({
            x: px,
            y: py,
            vx,
            vy,
            radius: Math.random() * 0.8 + 0.3,
            alpha: Math.random() * 0.65 + 0.15,
            maxLife: Math.floor(Math.random() * 70) + 40,
            life: 0,
            color
          });
        }
      }

      m.x = currentX;
      m.y = currentY;
      m.lastX = currentX;
      m.lastY = currentY;
    };

    const handleMouseLeave = () => {
      const m = mouseRef.current;
      m.x = -1000;
      m.y = -1000;
      m.lastX = -1000;
      m.lastY = -1000;
      m.speed = 0;
    };

    // Canvas animation paint loop
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const m = mouseRef.current;
      const active = activeParticlesRef.current;
      const staticGrains = backgroundGrainsRef.current;

      // 1. UPDATE AND RENDER AMBIENT NOISE SPECKLES (Vortex Distortion)
      staticGrains.forEach((g) => {
        // Simple organic drift in the air
        g.vx += (Math.random() - 0.5) * 0.015;
        g.vy += (Math.random() - 0.5) * 0.015;

        // Reset to initial location if drifted too far off scale
        const limit = 60;
        const devX = g.x - g.originalX;
        const devY = g.y - g.originalY;
        if (Math.abs(devX) > limit) g.vx -= devX * 0.0005;
        if (Math.abs(devY) > limit) g.vy -= devY * 0.0005;

        // Interaction coordinates with cursor
        if (m.x !== -1000) {
          const dx = m.x - g.x;
          const dy = m.y - g.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const activeRadius = 140;

          if (dist < activeRadius) {
            const force = (activeRadius - dist) / activeRadius;
            
            // Tangent circular swirl direction (vortex swirl)
            const angle = Math.atan2(dy, dx);
            const swirlX = Math.sin(angle) * force * 1.8;
            const swirlY = -Math.cos(angle) * force * 1.8;
            
            // Mix swirl velocity with magnetic attraction
            g.vx += swirlX * 0.15 + (dx / dist) * force * 0.05;
            g.vy += swirlY * 0.15 + (dy / dist) * force * 0.05;
            
            // Glow slightly brighter on mouse interaction
            g.alpha = Math.min(0.85, g.alpha + 0.025);
          } else {
            // Gradually decay back to normal passive states
            g.alpha = Math.max(0.12, g.alpha - 0.01);
          }
        } else {
          g.alpha = Math.max(0.12, g.alpha - 0.01);
        }

        // Apply friction drag
        g.vx *= 0.94;
        g.vy *= 0.94;
        
        g.x += g.vx;
        g.y += g.vy;

        // Out-of-bounds safety wraps
        if (g.x < 0) g.x = w;
        if (g.x > w) g.x = 0;
        if (g.y < 0) g.y = h;
        if (g.y > h) g.y = 0;

        // Render ambient grain
        ctx.fillStyle = g.color.replace(/[\d.]+\)$/, `${g.alpha})`);
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. UPDATE AND RENDER ACTIVE PAINT SPRAY TRAIL (Fading splatters)
      for (let i = active.length - 1; i >= 0; i--) {
        const p = active[i];
        p.life++;

        if (p.life >= p.maxLife) {
          active.splice(i, 1);
          continue;
        }

        // Inertia
        p.vx *= 0.97;
        p.vy *= 0.97;
        
        // Gentle gravitational falling/drifting pull
        p.vy += 0.004;

        p.x += p.vx;
        p.y += p.vy;

        // Calculate opacity based on remaining lifetime
        const lifeRatio = p.life / p.maxLife;
        const currentAlpha = p.alpha * (1 - lifeRatio);

        ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${currentAlpha})`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="grunge-spray-particles"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 bg-transparent mix-blend-screen overflow-hidden"
      style={{ contentVisibility: "auto" }}
    />
  );
}
