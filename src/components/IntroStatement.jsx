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
  const statsRef = useRef([]);
  const numsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordsRef.current.filter(Boolean),
        { opacity: 0.18, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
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
        statsRef.current.filter(Boolean),
        { y: 22, opacity: 0.14 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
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

        const match = stat.number.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
        const numStr = match ? match[1] : "0";
        const hasDecimal = numStr.includes(".");
        const decimalPlaces = hasDecimal ? numStr.split(".")[1].length : 0;
        const targetVal = parseFloat(numStr) || 0;
        const padLen = hasDecimal ? 0 : numStr.length;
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
            el.textContent = hasDecimal
              ? counterObj.val.toFixed(decimalPlaces)
              : Math.round(counterObj.val).toString().padStart(padLen, "0");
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
      className="relative w-full bg-[#FFFFFF] text-[#0F172A] py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-14 border-y border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-5">
          01 • ENGINEERING IMPACT
        </span>

        <h2 className="font-sans text-[1.75rem] sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.12] tracking-tight text-[#0F172A] max-w-5xl">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => (wordsRef.current[idx] = el)}
              className={`inline-block mr-[0.26em] will-change-transform ${
                word.highlight ? "text-[#2563EB]" : "text-[#0F172A]"
              }`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        <div
          ref={dividerRef}
          className="w-full h-[1px] bg-gradient-to-r from-[#2563EB]/65 via-[#E2E8F0] to-transparent my-9 sm:my-12"
        />

        {/* Boxless Editorial Animated Counters directly on Pure White Canvas */}
        <div className="stats-grid-wrap grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 sm:gap-x-10 lg:gap-x-12">
          {PERSONAL_INFO.stats.map((stat, idx) => {
            const match = stat.number.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
            const numStr = match ? match[1] : stat.number;
            const suffix = (match && match[2]) || "+";

            return (
              <div
                key={idx}
                ref={(el) => (statsRef.current[idx] = el)}
                className="group flex flex-col items-start text-left"
              >
                <div className="w-8 h-[2px] bg-[#2563EB]/50 group-hover:w-14 group-hover:bg-[#2563EB] transition-all duration-300 mb-4 rounded-full" />

                <div className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-none tracking-tight text-[#0F172A]">
                  <span ref={(el) => (numsRef.current[idx] = el)}>{numStr}</span>
                  <span className="text-[#2563EB]">{suffix}</span>
                </div>

                <div className="font-sans text-sm sm:text-base lg:text-lg font-bold text-[#0F172A] mt-3 leading-snug">
                  {stat.label}
                </div>

                <div className="font-sans text-xs sm:text-sm text-[#64748B] mt-1 leading-relaxed">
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
