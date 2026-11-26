import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Cpu } from "lucide-react";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function MotionShowcase() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [fps, setFps] = useState(60);
  const mouseRef = useRef({ x: -1000, y: -1000, isDown: false });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const buildParticles = (w, h) =>
      Array.from({ length: w < 640 ? 90 : 160 }, () => {
        const ox = Math.random() * w;
        const oy = Math.random() * h;
        return {
          x: ox,
          y: oy,
          originX: ox,
          originY: oy,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1,
          size: Math.random() * 2.4 + 1.1,
          color: Math.random() > 0.4 ? "#121214" : "#A87938",
        };
      });

    let particles = buildParticles(width, height);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      particles = buildParticles(width, height);
    };

    window.addEventListener("resize", handleResize);

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = clientX - rect.left;
      mouseRef.current.y = clientY - rect.top;
    };

    const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handleMouseDown = (e) => {
      updatePointer(e.clientX, e.clientY);
      mouseRef.current.isDown = true;
      soundEngine.playChime(520, 0.12, "sine");
    };
    const handleTouchStart = (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      mouseRef.current.isDown = true;
    };
    const handlePointerUp = () => {
      mouseRef.current.isDown = false;
    };
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.isDown = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchend", handlePointerUp);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    let lastTime = performance.now();
    let frameCount = 0;

    const render = (now) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = now;
      }

      ctx.fillStyle = "rgba(250, 248, 245, 0.35)";
      ctx.fillRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isDown = mouseRef.current.isDown;
      const forceRadius = isDown ? 190 : 120;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < forceRadius) {
          const force = (1 - dist / forceRadius) * (isDown ? -6 : 3.5);
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        p.vx += (p.originX - p.x) * 0.03;
        p.vy += (p.originY - p.y) * 0.03;
        p.vx *= 0.9;
        p.vy *= 0.9;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < Math.min(i + 4, particles.length); j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 80) {
            ctx.strokeStyle = `rgba(18, 18, 20, ${0.08 * (1 - d / 80)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchend", handlePointerUp);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="max-w-[var(--container-max)] mx-auto px-5 sm:px-8 lg:px-14 pb-12 sm:pb-16">
      <div
        className="relative w-full h-[320px] sm:h-[380px] rounded-3xl overflow-hidden border border-[#E5DAC6] bg-[#FAF8F5] shadow-[0_12px_36px_rgba(18,18,20,0.04)]"
        data-cursor="explore"
      >
        <canvas ref={canvasRef} className="w-full h-full block touch-pan-y" />

        {/* Clean Top HUD Bar — No Mobile Overlap */}
        <div className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-6 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="badge-tag text-[10px] sm:text-[11px] bg-white/85">
            <Sparkles size={12} color="var(--accent-gold)" />
            <span>KINETIC MOTION LAB</span>
          </div>

          <div className="badge-tag text-[10px] sm:text-[11px] bg-white/85 shrink-0">
            <Cpu size={12} color="var(--accent-gold)" />
            <span>{fps} FPS</span>
          </div>
        </div>

        {/* Clean Bottom Title Card */}
        <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 pointer-events-none">
          <div className="inline-block rounded-2xl bg-[#FAF8F5]/85 backdrop-blur-sm border border-[#E5DAC6]/70 px-4 py-2.5 sm:px-5 sm:py-3">
            <h3 className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-[#121214] leading-tight">
              MOTION IS PART OF THE EXPERIENCE.
            </h3>
            <span className="text-meta text-[10px] sm:text-xs block mt-1">
              [ HOVER OR TAP TO DISPLACE KINETIC NODES ]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
