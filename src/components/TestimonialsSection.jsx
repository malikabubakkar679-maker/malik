import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star, ArrowUpRight, ShieldCheck } from "lucide-react";
import { CLIENT_TESTIMONIALS } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const quoteCardRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const active = CLIENT_TESTIMONIALS[activeIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testi-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (idx) => {
    if (idx === activeIdx) return;
    soundEngine.playClick();
    setActiveIdx(idx);
    if (quoteCardRef.current) {
      gsap.fromTo(
        quoteCardRef.current,
        { y: 12, opacity: 0.45 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full bg-[#FAF8F5] text-[#121214] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-t border-[#121214]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="testi-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D6A13D]/40 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-3.5 shadow-xs">
              <Quote className="w-3.5 h-3.5 text-[#A87938]" />
              <span>CLIENT REVIEWS • 2+ YRS FREELANCE</span>
            </div>
            <h2 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#121214] leading-[1.04]">
              WHAT <span className="text-[#A87938]">CLIENTS SAY</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#525560] max-w-md leading-relaxed">
            Feedback from founders, academic institutions, and teams across 2+ years of freelance product engineering.
          </p>
        </div>

        {/* Interactive Split Spotlight */}
        <div className="testi-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Main Featured Quote Card */}
          <div
            ref={quoteCardRef}
            className="lg:col-span-7 rounded-3xl p-7 sm:p-10 bg-white border border-[#E5DAC6] shadow-[0_18px_50px_rgba(32,35,43,0.06)] flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-8 text-[#D6A13D]/12 pointer-events-none">
              <Quote className="w-40 h-40" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-[#D6A13D] text-[#D6A13D]" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D6A13D]/40 font-mono text-[11px] font-bold text-[#A87938]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {active.impact}
                </span>
              </div>

              <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#1A1C23] leading-[1.45] mb-8">
                “{active.quote}”
              </blockquote>
            </div>

            <div className="relative z-10 pt-6 border-t border-[#E5DAC6] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-[#121214]">
                  {active.author}
                </h3>
                <span className="font-mono text-xs text-[#686A73] block">
                  {active.role} • <strong className="text-[#A87938]">{active.company}</strong>
                </span>
              </div>

              {onOpenInquiry && (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenInquiry();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121214] text-white hover:bg-[#D6A13D] hover:text-[#121214] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Build Similar System</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Selector Column */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {CLIENT_TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-[#121214] text-white border-[#121214] shadow-lg"
                      : "bg-white/90 text-[#121214] border-[#E5DAC6] hover:border-[#D6A13D]"
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-widest block mb-0.5 ${
                        isSelected ? "text-[#D6A13D]" : "text-[#A87938]"
                      }`}
                    >
                      0{idx + 1} // {item.project}
                    </span>
                    <span className="font-bold text-sm sm:text-base block truncate">
                      {item.company}
                    </span>
                    <span className={`text-xs block truncate ${isSelected ? "text-white/75" : "text-[#686A73]"}`}>
                      {item.impact}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      isSelected ? "bg-[#D6A13D] text-[#121214]" : "bg-[#FAF6EE] text-[#A87938]"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
