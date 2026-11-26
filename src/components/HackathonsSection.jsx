import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Terminal, Zap, Mic } from "lucide-react";
import { HACKATHONS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function HackathonsSection() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hack-head-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 24, opacity: 0.15, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.52,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".hack-cards-grid",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hackathons"
      ref={sectionRef}
      className="relative w-full bg-[#0D111C] text-[#FAF8F5] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 overflow-hidden"
    >
      {/* Background Subtle Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(214,161,61,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,161,61,0.18) 1px, transparent 1px)",
          backgroundSize: "76px 76px",
        }}
        aria-hidden="true"
      />

      {/* Scrubbed Typographic Banner */}
      <div
        ref={marqueeRef}
        className="hidden md:block whitespace-nowrap font-display text-[5.5rem] lg:text-[7.5rem] font-black uppercase tracking-tight text-white/[0.03] leading-none pointer-events-none select-none mb-2"
        aria-hidden="true"
      >
        HACKATHONS • AI SPRINTS • CLOUD ARCHITECTURE • RAPID BUILDS • KEYNOTES •
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Split Header + Podium Keynote Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12 sm:mb-16">
          <div className="lg:col-span-7 hack-head-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-[#D6A13D]/40 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2CE84] mb-4">
              <Flame className="w-3.5 h-3.5 text-[#D6A13D]" />
              <span>HACKATHONS &amp; RAPID INNOVATION</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight text-white leading-[1.02]">
              SHIPPING UNDER <span className="text-[#D6A13D]">PRESSURE.</span>
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-[#AEB6C8] mt-4 max-w-2xl leading-relaxed">
              Beyond client production systems, I thrive in rapid AI &amp; cloud build sprints, campus engineering talks, and architecture challenges — turning raw concepts into working prototypes within hours.
            </p>
          </div>

          <div className="lg:col-span-5 hack-head-reveal">
            <div className="flex items-center gap-4 p-4 sm:p-5 rounded-3xl bg-[#151B2B] border border-[#D6A13D]/35 shadow-lg">
              <img
                src="/images/abubakar-podium.jpg"
                alt="Abubakar speaking on stage"
                className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl object-cover object-top shrink-0 border border-[#D6A13D]/45"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#D6A13D] mb-1">
                  <Mic className="w-3 h-3" />
                  <span>TECH SPEAKER &amp; BUILDER</span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                  From Stage Keynotes to Live Code
                </h3>
                <p className="text-xs text-[#9CA6BA] mt-1 leading-relaxed">
                  Mentoring students &amp; pitching AI/Cloud prototypes at National University, Pakistan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Hackathon Cards Grid */}
        <div className="hack-cards-grid grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {HACKATHONS.map((item, idx) => (
            <article
              key={item.number}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="group relative rounded-3xl p-6 sm:p-8 bg-[#141A29]/90 border border-white/10 hover:border-[#D6A13D]/60 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#D6A13D] via-[#F2CE84] to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#D6A13D]">
                      {item.number} //
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white/75">
                      {item.tag}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/6 border border-white/12 font-mono text-[10px] font-semibold text-[#F2CE84]">
                    <Zap className="w-3 h-3 text-[#D6A13D]" />
                    {item.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2 group-hover:text-[#F2CE84] transition-colors">
                  {item.title}
                </h3>

                <span className="block font-mono text-xs text-[#D6A13D] mb-3">
                  Role: {item.role}
                </span>

                <p className="text-sm text-[#B2BACB] leading-relaxed mb-5">
                  {item.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#0D111C] border border-white/10 font-mono text-[10.5px] font-semibold text-[#DCE2EE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3.5 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-[#F2CE84]">
                  <Terminal className="w-3.5 h-3.5 shrink-0 text-[#D6A13D]" />
                  <span>{item.outcome}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
