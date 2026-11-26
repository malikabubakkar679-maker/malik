import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowUpRight, Compass, Cpu, Layers, Cloud, Layout, Globe, Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Cpu, Layers, Cloud, Layout, Globe, Briefcase];

export default function ServicesSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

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
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 28, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".services-bento-grid",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-[#FAF8F5] text-[#16181D] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-t border-[#16181D]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Classic Architectural Header */}
        <div className="services-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D6A13D]/35 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-3.5 shadow-xs">
              <Compass className="w-3.5 h-3.5 text-[#A87938]" />
              <span>PROFESSIONAL CAPABILITIES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight text-[#16181D] leading-[1.02]">
              SERVICES &amp; <span className="text-[#A87938]">EXPERTISE</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#525560] max-w-md leading-relaxed">
            Senior-minded engineering across MERN/Next.js applications, AI LLM workflows, AWS cloud infrastructure, and executive-grade digital design.
          </p>
        </div>

        {/* Clean 3-Column Architectural Service Grid */}
        <div className="services-bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];

            return (
              <article
                key={srv.number}
                ref={(el) => (cardsRef.current[idx] = el)}
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => onOpenInquiry?.()}
                data-cursor="link"
                className="group relative rounded-3xl bg-white border border-[#E6DAC6] p-6 sm:p-8 shadow-[0_8px_28px_rgba(22,24,29,0.03)] hover:border-[#A87938] hover:shadow-[0_18px_42px_rgba(168,121,56,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                {/* Top Bronze Hairline Indicator */}
                <span className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#A87938] via-[#D6A13D] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#FAF5EC] border border-[#E6DAC6] flex items-center justify-center text-[#A87938] group-hover:bg-[#16181D] group-hover:text-white group-hover:border-[#16181D] transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#A87938]">
                        {srv.number} • {srv.category}
                      </span>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-[#E6DAC6] flex items-center justify-center text-[#525560] group-hover:bg-[#A87938] group-hover:text-white group-hover:border-[#A87938] transition-all">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#16181D] mb-1.5">
                    {srv.title}
                  </h3>
                  <span className="font-serif italic text-sm text-[#A87938] block mb-3">
                    {srv.tagline}
                  </span>

                  <p className="text-sm text-[#525560] leading-relaxed mb-6">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFE6D7] flex flex-wrap gap-1.5">
                  {srv.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-[#FAF6EE] border border-[#E6DAC6] font-mono text-[10px] font-semibold text-[#2B2D35]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
