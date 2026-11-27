import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSONAL_INFO } from "../data/portfolioData";
import { Hash } from "lucide-react";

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
        { opacity: 0.16, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            end: "top 40%",
            scrub: 0.55,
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
              start: "top 72%",
              end: "top 34%",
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
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".stats-grid-wrap",
            start: "top 88%",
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
      className="relative w-full bg-[#FFFFFF] text-[#191919] py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-y border-[#E7E5E0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F7F6F3] border border-[#E7E5E0] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C5A55] mb-6">
          <Hash className="w-3.5 h-3.5 text-[#B07D32]" />
          <span>01 • ENGINEERING STATEMENT</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.9rem] font-semibold leading-[1.12] tracking-tight text-[#191919] max-w-5xl">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => (wordsRef.current[idx] = el)}
              className={`inline-block mr-[0.28em] will-change-transform ${
                word.highlight ? "text-[#B07D32] italic" : "text-[#191919]"
              }`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        <div
          ref={dividerRef}
          className="w-full h-[1px] bg-gradient-to-r from-[#B07D32]/80 via-[#E7E5E0] to-transparent my-10 sm:my-12"
        />

        {/* Notion Database Metric Cards */}
        <div className="stats-grid-wrap grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {PERSONAL_INFO.stats.map((stat, idx) => {
            const rawNum = stat.number.replace(/[^0-9]/g, "");
            const suffix = stat.number.replace(/[0-9]/g, "") || "+";

            return (
              <div
                key={idx}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="group relative rounded-2xl bg-[#F7F6F3] hover:bg-white border border-[#E7E5E0] p-4 sm:p-6 lg:p-7 hover:border-[#B07D32] hover:shadow-[0_14px_34px_rgba(25,25,25,0.06)] hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-block px-2 py-0.5 rounded bg-white border border-[#E7E5E0] font-mono text-[10px] font-bold tracking-widest text-[#B07D32] mb-3">
                  KPI 0{idx + 1}
                </span>

                <div className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-none tracking-tight text-[#191919]">
                  <span ref={(el) => (numsRef.current[idx] = el)}>{rawNum}</span>
                  <span className="text-[#B07D32]">{suffix}</span>
                </div>

                <div className="font-sans text-sm sm:text-base lg:text-lg font-bold text-[#191919] mt-3 leading-snug">
                  {stat.label}
                </div>

                <div className="font-sans text-xs sm:text-sm text-[#5C5A55] mt-1 leading-relaxed">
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
