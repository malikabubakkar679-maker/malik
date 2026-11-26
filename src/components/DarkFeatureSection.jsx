import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

// Unified Clean Champagne-Cream Callout Banner (No discordant dark navy switch)
export default function DarkFeatureSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    let step = 0;
    const lines = 5;

    const render = () => {
      step += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = `rgba(168, 121, 56, ${0.12 + l * 0.05})`;

        for (let x = 0; x <= width; x += 14) {
          const y =
            height * 0.5 +
            Math.sin(x * 0.0045 + step + l * 0.8) * 44 +
            Math.cos(x * 0.0025 - step) * 22;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".callout-reveal-item",
        { y: 28, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F3ECE0] text-[#16181D] py-16 sm:py-22 lg:py-26 px-5 sm:px-8 lg:px-14 border-y border-[#E2D4BD] overflow-hidden"
    >
      {/* Clean Animated Wave Backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-75">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-8">
        <div className="callout-reveal-item inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D6A13D]/35 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] self-start shadow-xs">
          <Sparkles size={13} className="text-[#A87938]" />
          <span>AI ENGINEERING • CLOUD • UI CRAFT</span>
        </div>

        <h2 className="callout-reveal-item font-display text-3xl sm:text-5xl lg:text-[4.25rem] font-black uppercase tracking-tight text-[#16181D] leading-[1.02] max-w-5xl">
          ENGINEERED FOR SPEED, CLARITY{" "}
          <span className="font-serif italic font-semibold text-[#A87938] normal-case tracking-normal">
            and Lasting Impact.
          </span>
        </h2>

        <div className="callout-reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 pt-2">
          <p className="max-w-2xl text-[#4E515C] text-sm sm:text-base lg:text-lg leading-relaxed">
            Uniting formal Software Engineering fundamentals, AWS cloud architecture, and modern MERN + AI pipelines to ship clean products that clients trust and love using.
          </p>

          <button
            onClick={() => {
              soundEngine.playWhoosh("open");
              onOpenInquiry?.();
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#16181D] text-white hover:bg-[#A87938] font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:-translate-y-0.5 self-start md:self-auto shrink-0 cursor-pointer"
            data-cursor="link"
          >
            <span>START A CONVERSATION</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
