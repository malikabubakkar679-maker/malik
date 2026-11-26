import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap, Cloud, Cpu, CheckCircle2 } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ICONS_BY_ID = {
  "saylor-swe": Award,
  "national-uni-bscs": GraduationCap,
  "cloud-computing-track": Cloud,
  "ai-engineering-track": Cpu,
};

export default function CertificationsSection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cert-head-reveal",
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

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 26, opacity: 0.12, rotateX: 6, transformPerspective: 900 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cert-grid-wrap",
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
      id="certifications"
      ref={sectionRef}
      className="relative w-full bg-[#F5EFE4] text-[#121214] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-y border-[#D6A13D]/25 overflow-hidden"
    >
      {/* Subtle Ambient Gold Wash */}
      <div
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-45"
        style={{
          background: "radial-gradient(circle, rgba(214,161,61,0.18) 0%, transparent 70%)",
          filter: "blur(42px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="cert-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D6A13D]/40 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-3.5 shadow-xs">
              <GraduationCap className="w-3.5 h-3.5 text-[#A87938]" />
              <span>EDUCATION &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#121214] leading-[1.02]">
              CERTIFIED <span className="text-[#A87938]">FOUNDATION</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4D58] max-w-md leading-relaxed">
            Grounded in academic Computer Science at <strong className="text-[#121214]">National University, Pakistan</strong>, <strong className="text-[#121214]">Saylor University (2026)</strong>, and hands-on Cloud &amp; AI specialization.
          </p>
        </div>

        {/* Scrubbed Gold Line Divider */}
        <div ref={lineRef} className="w-full h-[1.5px] bg-gradient-to-r from-[#D6A13D] via-[#A87938]/40 to-transparent mb-10 sm:mb-12" />

        {/* 2x2 Editorial Credential Grid */}
        <div className="cert-grid-wrap grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = ICONS_BY_ID[cert.id] || Award;
            const isDark = cert.accent === "dark";

            return (
              <article
                key={cert.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                className={`group relative rounded-3xl p-6 sm:p-8 border transition-all duration-400 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between ${
                  isDark
                    ? "bg-[#12141C] text-[#FAF8F5] border-[#262B3B] shadow-[0_18px_45px_rgba(12,15,24,0.16)] hover:border-[#D6A13D]/60"
                    : "bg-[#FFFDF9] text-[#121214] border-[#E3D6BE] shadow-[0_12px_32px_rgba(32,35,43,0.05)] hover:border-[#D6A13D]"
                }`}
              >
                {/* Top Gold Corner Glow */}
                <div
                  className="absolute -right-12 -top-12 w-36 h-36 rounded-full pointer-events-none opacity-25 group-hover:opacity-45 transition-opacity"
                  style={{
                    background: "radial-gradient(circle, rgba(214,161,61,0.5) 0%, transparent 70%)",
                  }}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs ${
                          isDark
                            ? "bg-[#1C202E] border-[#D6A13D]/40 text-[#F2CE84]"
                            : "bg-[#FAF4E8] border-[#E3D6BE] text-[#A87938]"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6A13D] block">
                          {cert.code}
                        </span>
                        <span className={`font-mono text-xs font-semibold ${isDark ? "text-white/75" : "text-[#5E6068]"}`}>
                          {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border ${
                        isDark
                          ? "bg-[#D6A13D]/15 border-[#D6A13D]/45 text-[#F4D594]"
                          : "bg-[#FAF6EE] border-[#D6A13D]/40 text-[#A87938]"
                      }`}
                    >
                      {cert.year}
                    </span>
                  </div>

                  <h3 className={`font-serif text-2xl sm:text-[1.75rem] font-bold leading-snug mb-2.5 ${isDark ? "text-white" : "text-[#121214]"}`}>
                    {cert.title}
                  </h3>

                  <p className={`text-sm leading-relaxed mb-5 ${isDark ? "text-[#B6BDCB]" : "text-[#525560]"}`}>
                    {cert.highlight}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {cert.modules.map((mod) => (
                      <span
                        key={mod}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] font-semibold border ${
                          isDark
                            ? "bg-white/6 border-white/10 text-white/85"
                            : "bg-[#FAF6EE] border-[#E5DAC6] text-[#2A2C34]"
                        }`}
                      >
                        {mod}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`pt-4 border-t flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider ${
                      isDark ? "border-white/10 text-[#F2CE84]" : "border-[#E5DAC6] text-[#A87938]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {cert.status}
                    </span>
                    <span className={isDark ? "text-white/55" : "text-[#888894]"}>{cert.badge}</span>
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
