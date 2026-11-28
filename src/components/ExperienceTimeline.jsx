import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_TIMELINE } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { Briefcase, BookOpenCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits a narrative paragraph into crisp readable line-segments (~6-8 words each)
 * so GSAP ScrollTrigger can animate an authentic line-by-line reading reveal.
 */
function splitIntoReadableLines(text) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  const chunkSize = 7;
  for (let i = 0; i < words.length; i += chunkSize) {
    lines.push(words.slice(i, i + chunkSize).join(" "));
  }
  return lines;
}

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-head-reveal",
        { y: 24, opacity: 0.15 },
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

      // Vertical bronze spine fills continuously with page scroll
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: ".timeline-list-wrap",
              start: "top 75%",
              end: "bottom 68%",
              scrub: 0.55,
            },
          }
        );
      }

      // Each timeline block enters cleanly and triggers GSAP Line-by-Line Reading Ink Reveal
      itemsRef.current.filter(Boolean).forEach((itemEl) => {
        const readLines = itemEl.querySelectorAll(".exp-read-line");
        const metaCols = itemEl.querySelectorAll(".exp-meta-reveal");

        gsap.fromTo(
          metaCols,
          { y: 20, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: itemEl,
              start: "top 86%",
              once: true,
            },
          }
        );

        if (readLines.length > 0) {
          gsap.fromTo(
            readLines,
            {
              opacity: 0.45,
              color: "#94A3B8",
              y: 8,
            },
            {
              opacity: 1,
              color: "#0F172A",
              y: 0,
              stagger: 0.28,
              ease: "power2.out",
              scrollTrigger: {
                trigger: itemEl,
                start: "top 86%",
                end: "center 58%",
                scrub: 0.5,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-[#FFFFFF] text-[#0F172A] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="exp-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D4ED8] mb-3.5 shadow-2xs">
              <Briefcase className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>06 • CAREER &amp; COMMISSIONS</span>
            </div>
            <h2 className="font-display text-[1.55rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[1.06]">
              EXPERIENCE &amp; <span className="text-[#2563EB]">BACKGROUND</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-[11px] font-semibold text-[#475569] self-start lg:self-auto shadow-2xs">
            <BookOpenCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Scroll to trigger line-by-line reading reveal</span>
          </div>
        </div>

        <div className="timeline-list-wrap relative pl-6 sm:pl-9">
          {/* Background static rail + Scrubbed cobalt progress spine */}
          <div
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-[1.5px] bg-[#E2E8F0] rounded-full"
            aria-hidden="true"
          />
          <div
            ref={spineRef}
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#0F172A] rounded-full will-change-transform"
            aria-hidden="true"
          />

          <div className="space-y-5 sm:space-y-6">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const lines = splitIntoReadableLines(item.description);

              return (
                <article
                  key={idx}
                  ref={(el) => (itemsRef.current[idx] = el)}
                  onMouseEnter={() => soundEngine.playHover()}
                  data-cursor="link"
                  className="relative rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB]/65 p-5 sm:p-8 shadow-[0_8px_24px_rgba(15,23,42,0.03)] transition-colors"
                >
                  {/* Node marker sitting cleanly on vertical spine */}
                  <span
                    className="block absolute -left-[20px] sm:-left-[28px] top-7 sm:top-9 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-4 ring-[#FFFFFF] shadow-2xs"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                    {/* Year Column */}
                    <div className="exp-meta-reveal lg:col-span-3">
                      <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-serif text-lg sm:text-xl font-bold text-[#1D4ED8]">
                        {item.year}
                      </span>
                      <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#64748B] mt-2">
                        MILESTONE 0{idx + 1}
                      </span>
                    </div>

                    {/* Role & Line-by-Line Reading Narrative */}
                    <div className="lg:col-span-9">
                      <div className="exp-meta-reveal mb-4">
                        <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold text-[#0F172A] leading-snug">
                          {item.role}
                        </h3>
                        <div className="font-mono text-xs sm:text-sm text-[#475569] mt-1">
                          {item.organization} •{" "}
                          <span className="text-[#2563EB] font-semibold">{item.period}</span>
                        </div>
                      </div>

                      {/* Signature Line-by-Line GSAP Scrubbed Reader */}
                      <div
                        className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm sm:text-base lg:text-[1.08rem] leading-[1.7] font-medium space-y-1"
                        aria-label={item.description}
                      >
                        {lines.map((lineText, lineIdx) => (
                          <span
                            key={lineIdx}
                            className="exp-read-line block transition-colors will-change-transform"
                          >
                            {lineText}
                          </span>
                        ))}
                      </div>

                      <div className="exp-meta-reveal flex flex-wrap gap-1.5 mt-4">
                        {item.technologies.map((tech, tIdx) => (
                          <span key={tIdx} className="notion-prop-pill text-[10.5px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
