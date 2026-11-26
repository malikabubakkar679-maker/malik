import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, ChevronLeft, ChevronRight, Quote, MapPin, Sparkles } from "lucide-react";
import { HACKATHONS } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function HackathonsSection() {
  const sectionRef = useRef(null);
  const slideStageRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const current = HACKATHONS[activeIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hack-reveal",
        { y: 26, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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

  const animateSlideChange = (nextIdx) => {
    soundEngine.playClick();
    setActiveIdx(nextIdx);
    if (slideStageRef.current) {
      gsap.fromTo(
        slideStageRef.current,
        { opacity: 0.25, y: 14, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  };

  const handlePrev = () => {
    animateSlideChange(activeIdx === 0 ? HACKATHONS.length - 1 : activeIdx - 1);
  };

  const handleNext = () => {
    animateSlideChange((activeIdx + 1) % HACKATHONS.length);
  };

  return (
    <section
      id="hackathons"
      ref={sectionRef}
      className="relative w-full bg-[#F5EFE4] text-[#16181D] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-y border-[#E5DAC6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Editorial Section Header */}
        <div className="hack-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5DAC6] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-3.5 shadow-2xs">
              <Trophy className="w-3.5 h-3.5 text-[#A87938]" />
              <span>COMPETITIVE SPRINT WINS • 01 — 05</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#16181D] leading-[1.02]">
              HACKATHONS &amp; <span className="text-[#A87938]">PODIUMS</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#525560] max-w-md leading-relaxed">
            Real competition milestones — from <strong className="text-[#16181D]">1st Position at Cerebras &amp; OpenAI</strong> and <strong className="text-[#16181D]">Peshawar National Competition</strong> to <strong className="text-[#16181D]">Clerk/Supabase</strong>, <strong className="text-[#16181D]">Saylani</strong>, and <strong className="text-[#16181D]">Notion</strong>.
          </p>
        </div>

        {/* Clickable Numbered Selector Bar */}
        <div className="hack-reveal flex flex-wrap items-center gap-2 mb-6 sm:mb-8">
          {HACKATHONS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.number}
                onClick={() => animateSlideChange(idx)}
                className={`px-3.5 sm:px-4.5 py-2 rounded-full font-mono text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#16181D] text-white border-[#16181D] shadow-sm"
                    : "bg-white text-[#525560] border-[#E5DAC6] hover:border-[#A87938] hover:text-[#16181D]"
                }`}
              >
                <span className={isActive ? "text-[#D6A13D]" : "text-[#A87938]"}>
                  {item.number}
                </span>
                <span className="truncate max-w-[160px] sm:max-w-none">{item.event}</span>
                <span
                  className={`hidden sm:inline px-2 py-0.5 rounded-full text-[9.5px] ${
                    isActive ? "bg-white/15 text-[#F4D594]" : "bg-[#FAF6EE] text-[#A87938]"
                  }`}
                >
                  {item.rank}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Animated Slider Card */}
        <div
          ref={slideStageRef}
          className="hack-reveal rounded-3xl bg-white border border-[#E5DAC6] shadow-[0_20px_55px_rgba(22,24,29,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Visual Image Showcase */}
          <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px] lg:min-h-[420px] bg-[#FAF6EE] border-b lg:border-b-0 lg:border-r border-[#E5DAC6] overflow-hidden">
            <img
              src={current.image}
              alt={`${current.event} showcase`}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#16181D] text-white font-mono text-[11px] font-bold uppercase tracking-wider shadow-md">
              <Trophy className="w-3.5 h-3.5 text-[#D6A13D]" />
              <span>{current.rank}</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-white/92 backdrop-blur-sm border border-[#E5DAC6]">
              <span className="font-mono text-[11px] font-bold text-[#16181D] truncate">
                {current.highlight}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A87938] shrink-0">
                <MapPin className="w-3 h-3" />
                {current.location}
              </span>
            </div>
          </div>

          {/* Right Narrative, Tech & Reflection Quote */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#A87938]">
                  {current.number} // {current.event}
                </span>
                <span className="font-mono text-xs font-semibold text-[#686A73]">
                  {activeIdx + 1} / {HACKATHONS.length}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-[#16181D] leading-snug mb-3">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-[#4A4D58] leading-relaxed mb-6">
                {current.summary}
              </p>

              {/* Thoughtful Engineering Insight ("Achi Bate") */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#E5DAC6] mb-6">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#A87938] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>KEY TAKEAWAY</span>
                </div>
                <blockquote className="font-serif italic text-sm sm:text-base text-[#23252E] leading-relaxed flex items-start gap-2">
                  <Quote className="w-4 h-4 text-[#A87938] shrink-0 mt-1" />
                  <span>“{current.insight}”</span>
                </blockquote>
              </div>

              <div className="flex flex-wrap gap-2">
                {current.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DAC6] font-mono text-[11px] font-semibold text-[#16181D]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="pt-5 border-t border-[#E5DAC6] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {HACKATHONS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => animateSlideChange(idx)}
                    aria-label={`Go to hackathon slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIdx ? "w-7 bg-[#A87938]" : "w-2 bg-[#D8CBB3] hover:bg-[#A87938]/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-[#E5DAC6] bg-[#FAF8F5] hover:bg-[#16181D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Hackathon"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#16181D] hover:bg-[#A87938] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  aria-label="Next Hackathon"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
