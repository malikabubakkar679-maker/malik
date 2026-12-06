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
        { y: 24, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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
        { opacity: 0.25, y: 12, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" }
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
      className="relative w-full bg-[#FFFFFF] text-[#0F172A] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Section Header */}
        <div className="hack-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D4ED8] mb-3.5 shadow-2xs">
              <Trophy className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>08 • COMPETITIVE WINS • 01 — 05</span>
            </div>
            <h2 className="font-display text-[1.6rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[1.04]">
              HACKATHONS &amp; <span className="text-[#2563EB]">PODIUMS</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            Real competition milestones — from <strong className="text-[#0F172A]">1st Position at Cerebras &amp; OpenAI</strong> and <strong className="text-[#0F172A]">Peshawar National Competition</strong> to <strong className="text-[#0F172A]">Clerk/Supabase</strong>, <strong className="text-[#0F172A]">Saylani</strong>, and <strong className="text-[#0F172A]">Notion</strong>.
          </p>
        </div>

        {/* Clickable Selector Bar */}
        <div className="hack-reveal flex flex-wrap items-center gap-2 mb-6 sm:mb-8">
          {HACKATHONS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.number}
                onClick={() => animateSlideChange(idx)}
                className={`px-3.5 sm:px-4 py-2 rounded-full font-mono text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#2563EB] text-white border-[#2563EB] shadow-[0_6px_16px_rgba(37,99,235,0.25)]"
                    : "bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:border-[#2563EB] hover:text-[#1D4ED8]"
                }`}
              >
                <span className={isActive ? "text-[#DBEAFE]" : "text-[#2563EB]"}>
                  {item.number}
                </span>
                <span className="truncate max-w-[160px] sm:max-w-none">{item.event}</span>
                <span
                  className={`hidden sm:inline px-2 py-0.5 rounded-full text-[9.5px] ${
                    isActive ? "bg-white/20 text-white" : "bg-[#EFF6FF] text-[#1D4ED8]"
                  }`}
                >
                  {item.rank}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Animated Spotlight Container */}
        <div
          ref={slideStageRef}
          className="hack-reveal rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-[0_18px_48px_rgba(15,23,42,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Artwork Showcase */}
          <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px] lg:min-h-[420px] bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] overflow-hidden">
            <img
              src={current.image}
              alt={`${current.event} showcase`}
              width="960"
              height="536"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white font-mono text-[11px] font-bold uppercase tracking-wider shadow-md">
              <Trophy className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{current.rank}</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-sm border border-[#E2E8F0]">
              <span className="font-mono text-[11px] font-bold text-[#0F172A] truncate">
                {current.highlight}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2563EB] shrink-0">
                <MapPin className="w-3 h-3" />
                {current.location}
              </span>
            </div>
          </div>

          {/* Right Narrative, Tech & Key Takeaway Callout */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  {current.number} // {current.event}
                </span>
                <span className="font-mono text-xs font-semibold text-[#64748B]">
                  {activeIdx + 1} / {HACKATHONS.length}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-[#0F172A] leading-snug mb-3">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                {current.summary}
              </p>

              {/* Clean Ice-Tint Callout Block */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] mb-6">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#2563EB] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>KEY TAKEAWAY</span>
                </div>
                <blockquote className="font-serif italic text-sm sm:text-base text-[#0F172A] leading-relaxed flex items-start gap-2">
                  <Quote className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                  <span>“{current.insight}”</span>
                </blockquote>
              </div>

              <div className="flex flex-wrap gap-2">
                {current.stack.map((tech) => (
                  <span key={tech} className="notion-prop-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {HACKATHONS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => animateSlideChange(idx)}
                    aria-label={`Go to hackathon slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIdx ? "w-7 bg-[#2563EB]" : "w-2 bg-[#CBD5E1]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#0F172A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Hackathon"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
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
