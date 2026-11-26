import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CREATIVE_PROCESS } from "../data/portfolioData";
import { Compass } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CreativeProcess() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-head-reveal",
        { y: 24, opacity: 0 },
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

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 36, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-grid-cards",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="process-section">
      <div className="process-head-reveal">
        <div className="badge-tag" style={{ marginBottom: "0.85rem" }}>
          <Compass size={13} color="var(--accent-gold)" />
          <span>METHODOLOGY &amp; DELIVERY</span>
        </div>
        <h2 className="heading-section">THE CREATIVE PROCESS</h2>
      </div>

      <div className="process-grid-cards">
        {CREATIVE_PROCESS.map((step, idx) => (
          <div
            key={step.number}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="process-card group"
            data-cursor="link"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="process-card-num px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E5DAC6] text-[#A87938]">
                {step.number}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6A13D]/50 group-hover:bg-[#D6A13D] group-hover:scale-125 transition-all" />
            </div>
            <h3 className="process-card-name">{step.name}</h3>
            <p className="process-card-detail">{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
