import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  Cloud,
  Layout,
  Globe,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Cpu, Layers, Cloud, Layout, Globe, Briefcase];

export default function ServicesSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const sliderCardRef = useRef(null);
  const cardsRef = useRef([]);
  const [viewMode, setViewMode] = useState("slider"); // 'slider' | 'grid'
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-head-reveal",
        { y: 24, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (viewMode === "grid") {
        gsap.fromTo(
          cardsRef.current.filter(Boolean),
          { y: 24, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [viewMode]);

  const changeSlide = (idx) => {
    soundEngine.playClick();
    const clamped = (idx + SERVICES.length) % SERVICES.length;
    setActiveSlide(clamped);
    if (sliderCardRef.current) {
      gsap.fromTo(
        sliderCardRef.current,
        { opacity: 0.25, x: 20 },
        { opacity: 1, x: 0, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  };

  const currentService = SERVICES[activeSlide];
  const CurrentIcon = SERVICE_ICONS[activeSlide % SERVICE_ICONS.length];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-[#F7F6F3] text-[#191919] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E7E5E0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Notion View Toggle (Slider vs Grid Containers) */}
        <div className="services-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E7E5E0] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#B07D32] mb-3 shadow-2xs">
              <Compass className="w-3.5 h-3.5" />
              <span>04 • PROFESSIONAL CAPABILITIES</span>
            </div>
            <h2 className="font-display text-[1.65rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#191919] leading-[1.04]">
              SERVICES &amp; <span className="text-[#B07D32]">EXPERTISE</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center p-1 rounded-xl bg-white border border-[#E7E5E0] shrink-0">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode("slider");
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  viewMode === "slider"
                    ? "bg-[#191919] text-white"
                    : "text-[#5C5A55] hover:text-[#191919]"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>Slider View</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode("grid");
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#191919] text-white"
                    : "text-[#5C5A55] hover:text-[#191919]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                <span>All 6 Containers</span>
              </button>
            </div>
          </div>
        </div>

        {/* SLIDER VIEW: Interactive Notion Service Spotlight + Selector Strip */}
        {viewMode === "slider" ? (
          <div className="services-head-reveal space-y-5">
            {/* Clickable Service Index Tabs */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {SERVICES.map((srv, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={srv.number}
                    onClick={() => changeSlide(idx)}
                    className={`shrink-0 px-4 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? "bg-[#191919] text-white border-[#191919] shadow-xs"
                        : "bg-white text-[#5C5A55] border-[#E7E5E0] hover:border-[#B07D32] hover:text-[#191919]"
                    }`}
                  >
                    <span className={isActive ? "text-[#D69E4E]" : "text-[#B07D32]"}>
                      {srv.number}
                    </span>
                    <span>{srv.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Spotlight Container */}
            <div
              ref={sliderCardRef}
              className="rounded-3xl bg-white border border-[#E7E5E0] p-6 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(25,25,25,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F7F6F3] border border-[#E7E5E0] flex items-center justify-center text-[#B07D32]">
                    <CurrentIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B07D32] block">
                      CAPABILITY {currentService.number} / 0{SERVICES.length}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#5C5A55]">
                      {currentService.category}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#191919] mb-2">
                  {currentService.title}
                </h3>

                <span className="font-serif italic text-lg sm:text-xl text-[#B07D32] block mb-4">
                  {currentService.tagline}
                </span>

                <p className="text-sm sm:text-base lg:text-lg text-[#5C5A55] leading-relaxed max-w-2xl">
                  {currentService.description}
                </p>
              </div>

              {/* Right Notion Deliverables Checklist Container */}
              <div className="lg:col-span-5 rounded-2xl bg-[#F7F6F3] border border-[#E7E5E0] p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5C5A55] block mb-3.5">
                    DELIVERABLES &amp; SCOPE
                  </span>
                  <div className="space-y-2.5">
                    {currentService.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-sm font-semibold text-[#191919]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#B07D32] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenInquiry?.();
                  }}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#191919] hover:bg-[#B07D32] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Discuss This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Slider Bottom Controls */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                {SERVICES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => changeSlide(idx)}
                    aria-label={`Service slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide ? "w-7 bg-[#B07D32]" : "w-2 bg-[#D6D3CE]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => changeSlide(activeSlide - 1)}
                  className="w-10 h-10 rounded-xl border border-[#E7E5E0] bg-white hover:bg-[#191919] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Service"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => changeSlide(activeSlide + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#191919] hover:bg-[#B07D32] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  aria-label="Next Service"
                >
                  <span>Next Service</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ALL 6 CONTAINERS GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICES.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];

              return (
                <article
                  key={srv.number}
                  ref={(el) => (cardsRef.current[idx] = el)}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => onOpenInquiry?.()}
                  data-cursor="link"
                  className="group relative rounded-2xl bg-white border border-[#E7E5E0] p-6 sm:p-7 shadow-[0_8px_24px_rgba(25,25,25,0.03)] hover:border-[#B07D32] hover:shadow-[0_18px_40px_rgba(25,25,25,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
                >
                  <span className="absolute top-0 inset-x-0 h-[2.5px] bg-[#B07D32] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#F7F6F3] border border-[#E7E5E0] flex items-center justify-center text-[#B07D32] group-hover:bg-[#191919] group-hover:text-white group-hover:border-[#191919] transition-colors duration-300">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B07D32]">
                          {srv.number} • {srv.category}
                        </span>
                      </div>

                      <span className="w-8 h-8 rounded-lg border border-[#E7E5E0] flex items-center justify-center text-[#5C5A55] group-hover:bg-[#B07D32] group-hover:text-white group-hover:border-[#B07D32] transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#191919] mb-1.5">
                      {srv.title}
                    </h3>
                    <span className="font-serif italic text-sm text-[#B07D32] block mb-3">
                      {srv.tagline}
                    </span>

                    <p className="text-sm text-[#5C5A55] leading-relaxed mb-6">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E7E5E0] flex flex-wrap gap-1.5">
                    {srv.deliverables.map((item) => (
                      <span key={item} className="notion-prop-pill text-[10.5px]">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
