import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowUpRight, Compass, Cpu, Layers, Cloud, Layout, Globe, Briefcase, CheckCircle2 } from "lucide-react";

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
        { y: 24, opacity: 0.14 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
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
        { y: 28, opacity: 0.14, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".services-bento-grid",
            start: "top 88%",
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
      className="relative w-full bg-[#FFFFFF] text-[#0F172A] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-t border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Architectural Header — Direct All-6 Services View */}
        <div className="services-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8] mb-3.5 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>04 • PROFESSIONAL CAPABILITIES</span>
            </div>
            <h2 className="font-display text-[1.7rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[1.04]">
              SERVICES &amp; <span className="text-[#2563EB]">EXPERTISE</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            Senior-minded engineering across MERN &amp; Next.js applications, AI LLM workflows, AWS cloud infrastructure, and executive digital design.
          </p>
        </div>

        {/* Clean 6-Card Architectural Bento Grid */}
        <div className="services-bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];

            return (
              <article
                key={srv.number}
                ref={(el) => (cardsRef.current[idx] = el)}
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => {
                  soundEngine.playClick();
                  onOpenInquiry?.();
                }}
                data-cursor="link"
                className="group relative rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_8px_28px_rgba(15,23,42,0.03)] hover:border-[#2563EB]/70 hover:shadow-[0_20px_48px_rgba(37,99,235,0.1)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                {/* Animated Top Cobalt Hairline Bar */}
                <span className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-all duration-300 shrink-0 shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2563EB] truncate">
                        {srv.number} • {srv.category}
                      </span>
                    </div>

                    <span className="w-9 h-9 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center text-[#475569] group-hover:bg-[#0F172A] group-hover:text-white group-hover:border-[#0F172A] transition-all shrink-0">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#0F172A] mb-1.5 group-hover:text-[#1D4ED8] transition-colors">
                    {srv.title}
                  </h3>
                  <span className="font-sans text-xs sm:text-sm font-semibold text-[#2563EB] block mb-3">
                    {srv.tagline}
                  </span>

                  <p className="text-sm text-[#475569] leading-relaxed mb-6">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {srv.deliverables.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] group-hover:bg-[#EFF6FF]/70 group-hover:border-[#DBEAFE] font-mono text-[10.5px] font-semibold text-[#334155] transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#2563EB] shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B] group-hover:text-[#2563EB] transition-colors pt-1">
                    <span>Click to Request Scope</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
