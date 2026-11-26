import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_TIMELINE } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );

      // Scrubbed vertical gold timeline spine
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
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }

      itemsRef.current.filter(Boolean).forEach((item, idx) => {
        gsap.fromTo(
          item,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: idx * 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="exp-head-reveal" style={{ marginBottom: "2.75rem" }}>
        <div className="badge-tag" style={{ marginBottom: "0.85rem" }}>
          <Briefcase size={13} color="var(--accent-gold)" />
          <span>CAREER &amp; COMMISSIONS</span>
        </div>
        <h2 className="heading-section">EXPERIENCE &amp; BACKGROUND</h2>
      </div>

      <div className="timeline-list-wrap relative pl-5 sm:pl-8">
        {/* Background static spine + Scrubbed animated gold spine */}
        <div className="absolute left-1.5 sm:left-2.5 top-2 bottom-2 w-[1.5px] bg-[#121214]/10 rounded-full" aria-hidden="true" />
        <div
          ref={spineRef}
          className="absolute left-1.5 sm:left-2.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#D6A13D] via-[#A87938] to-[#121214] rounded-full will-change-transform"
          aria-hidden="true"
        />

        <div className="timeline-list">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (itemsRef.current[idx] = el)}
              className="timeline-item relative"
              onMouseEnter={() => soundEngine.playHover()}
              data-cursor="link"
            >
              {/* Gold Node Marker centered cleanly on spine */}
              <span
                className="block absolute -left-[17px] sm:-left-[26px] top-[1.85rem] sm:top-[2.95rem] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#D6A13D] ring-4 ring-[#FAF8F5] shadow-xs"
                aria-hidden="true"
              />

              <div className="timeline-year">{item.year}</div>

              <div>
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">
                  {item.organization} • <span style={{ color: "var(--accent-gold)" }}>{item.period}</span>
                </div>
              </div>

              <div>
                <p className="timeline-desc">{item.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {item.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="badge-tag"
                      style={{ fontSize: "0.68rem", padding: "0.22rem 0.65rem" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
