import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSONAL_INFO } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = [
  { text: "I", highlight: false },
  { text: "DESIGN,", highlight: true },
  { text: "ENGINEER", highlight: false },
  { text: "AND", highlight: false },
  { text: "SCALE", highlight: true },
  { text: "WEB,", highlight: false },
  { text: "AI", highlight: true },
  { text: "&", highlight: false },
  { text: "CLOUD", highlight: true },
  { text: "SYSTEMS.", highlight: false },
];

export default function IntroStatement() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);
  const dividerRef = useRef(null);
  const cardsRef = useRef([]);
  const numsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current.filter(Boolean),
        { opacity: 0.2, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            end: "top 38%",
            scrub: 0.6,
          },
        }
      );

      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "top 30%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 24, opacity: 0.12, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".stats-grid-wrap",
            start: "top 92%",
            once: true,
          },
        }
      );

      PERSONAL_INFO.stats.forEach((stat, idx) => {
        const el = numsRef.current[idx];
        if (!el) return;
        const rawNum = stat.number.replace(/[^0-9]/g, "");
        const targetVal = parseInt(rawNum, 10) || 0;
        const padLen = rawNum.length;
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: targetVal,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".stats-grid-wrap",
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counterObj.val).toString().padStart(padLen, "0");
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative w-full bg-[#FAF8F5] py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-b border-[#121214]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#D6A13D]/35 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#52525D] mb-6 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#D6A13D]" />
          <span>ENGINEERING STATEMENT</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.85rem] font-semibold leading-[1.12] tracking-tight text-[#121214] max-w-5xl">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => (wordsRef.current[idx] = el)}
              className={`inline-block mr-[0.28em] will-change-transform ${
                word.highlight ? "text-[#A87938] italic" : "text-[#121214]"
              }`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        <div
          ref={dividerRef}
          className="w-full h-[1.5px] bg-gradient-to-r from-[#D6A13D]/70 via-[#A87938]/25 to-transparent my-10 sm:my-12"
        />

        <div className="stats-grid-wrap grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {PERSONAL_INFO.stats.map((stat, idx) => {
            const rawNum = stat.number.replace(/[^0-9]/g, "");
            const suffix = stat.number.replace(/[0-9]/g, "") || "+";

            return (
              <div
                key={idx}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="group relative rounded-2xl bg-white/92 backdrop-blur-sm border border-[#E5DAC6] p-4 sm:p-6 lg:p-7 shadow-[0_8px_24px_rgba(18,18,20,0.03)] hover:border-[#D6A13D] hover:shadow-[0_16px_36px_rgba(214,161,61,0.14)] hover:-translate-y-1 transition-all duration-300"
              >
                <span className="block font-mono text-[10px] sm:text-[11px] font-bold tracking-widest text-[#A87938] mb-2">
                  0{idx + 1} // METRIC
                </span>

                <div className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold leading-none tracking-tight text-[#121214]">
                  <span ref={(el) => (numsRef.current[idx] = el)}>{rawNum}</span>
                  <span className="text-[#A87938]">{suffix}</span>
                </div>

                <div className="font-sans text-sm sm:text-base lg:text-lg font-bold text-[#121214] mt-3 leading-snug">
                  {stat.label}
                </div>

                <div className="font-sans text-xs sm:text-sm text-[#6B6B76] mt-1 leading-relaxed">
                  {stat.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
