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
        { y: 26, opacity: 0.12 },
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

  const handleSelect = (idx) => {
    if (idx === activeIdx) return;
    soundEngine.playClick();
    setActiveIdx(idx);
    if (quoteCardRef.current) {
      gsap.fromTo(
        quoteCardRef.current,
        { y: 12, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full bg-[#F8FAFC] text-[#0F172A] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="testi-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D4ED8] mb-3.5">
              <Quote className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>09 • CLIENT REVIEWS • 2+ YRS FREELANCE</span>
            </div>
            <h2 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[1.04]">
              WHAT <span className="text-[#2563EB]">CLIENTS SAY</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            Feedback from founders, academic institutions, and teams across 2+ years of freelance product engineering.
          </p>
        </div>

        <div className="testi-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Featured Quote Block */}
          <div
            ref={quoteCardRef}
            className="lg:col-span-7 rounded-3xl p-7 sm:p-10 bg-[#FFFFFF] border border-[#E2E8F0] shadow-[0_14px_38px_rgba(15,23,42,0.04)] flex flex-col justify-between relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-[#2563EB] text-[#2563EB]" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold text-[#1D4ED8]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                  {active.impact}
                </span>
              </div>

              <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.72rem] text-[#0F172A] leading-[1.45] mb-8">
                “{active.quote}”
              </blockquote>
            </div>

            <div className="relative z-10 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-[#0F172A]">
                  {active.author}
                </h3>
                <span className="font-mono text-xs text-[#475569] block">
                  {active.role} • <strong className="text-[#2563EB]">{active.company}</strong>
                </span>
              </div>

              {onOpenInquiry && (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenInquiry();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F172A] text-white hover:bg-[#2563EB] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Build Similar System</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Client Selector Column */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {CLIENT_TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-sm"
                      : "bg-[#FFFFFF] text-[#0F172A] border-[#E2E8F0] hover:border-[#2563EB]"
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-widest block mb-0.5 ${
                        isSelected ? "text-[#93C5FD]" : "text-[#2563EB]"
                      }`}
                    >
                      0{idx + 1} // {item.project}
                    </span>
                    <span className="font-bold text-sm sm:text-base block truncate">
                      {item.company}
                    </span>
                    <span className={`text-xs block truncate ${isSelected ? "text-slate-300" : "text-[#475569]"}`}>
                      {item.impact}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      isSelected ? "bg-[#2563EB] text-white" : "bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE]"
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
