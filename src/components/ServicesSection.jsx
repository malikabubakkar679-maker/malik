import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowRight, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-head-reveal",
        { y: 28, opacity: 0 },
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

      rowsRef.current.filter(Boolean).forEach((row, idx) => {
        gsap.fromTo(
          row,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: idx * 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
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
    <section id="services" ref={sectionRef} className="services-section">
      <div className="services-head-reveal" style={{ marginBottom: "2.75rem" }}>
        <div className="badge-tag" style={{ marginBottom: "0.85rem" }}>
          <Wrench size={13} color="var(--accent-gold)" />
          DISCIPLINES &amp; CAPABILITIES
        </div>
        <h2 className="heading-section">SERVICES &amp; EXPERTISE</h2>
      </div>

      <div className="services-rows-list">
        {SERVICES.map((srv, idx) => (
          <div
            key={srv.number}
            ref={(el) => (rowsRef.current[idx] = el)}
            className="service-row-item"
            onMouseEnter={() => soundEngine.playHover()}
            onClick={() => onOpenInquiry?.()}
            data-cursor="link"
          >
            <div className="service-row-num">{srv.number}</div>

            <div className="service-row-title-wrap">
              <h3 className="service-row-title">{srv.title}</h3>
              <span className="service-row-tagline">{srv.tagline}</span>
            </div>

            <p className="service-row-desc">{srv.description}</p>

            <div className="service-row-arrow">
              <ArrowRight size={20} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
