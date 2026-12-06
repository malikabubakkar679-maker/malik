import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, BookOpenCheck, Briefcase, Cloud, Cpu, GraduationCap, UserCheck } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const MILESTONE_PILLS = [
  { icon: Award, label: "Saylor SWE • 86.3%" },
  { icon: Cloud, label: "AWS Cloud Computing" },
  { icon: Cpu, label: "1st Place OpenAI / Cerebras" },
  { icon: GraduationCap, label: "CIT & DIT • Peshawar" },
  { icon: Briefcase, label: "SMIT MERN & 2+ Yrs Freelance", dark: true },
];

const EDUCATION_STEPS = [
  { year: "2023", title: "Matriculation", school: "Itefaq Model School" },
  { year: "2023–2025", title: "FA / FSc", school: "Federal Government College" },
  { year: "2025–Present", title: "BS Computer Science (3rd Sem)", school: "National University, Islamabad" },
];

function ReadableTextParagraph({ text, className = "" }) {
  const words = text.trim().split(/\s+/);
  return (
    <p className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span className="about-read-word inline">
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </p>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const readWrapRef = useRef(null);
  const readBarRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 22, opacity: 0.14 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        }
      );

      // Word-by-word GSAP ScrollTrigger Read-Text Ink Reveal across all About details
      const readWords = readWrapRef.current?.querySelectorAll(".about-read-word");
      if (readWords && readWords.length > 0) {
        gsap.fromTo(
          readWords,
          { color: "#94A3B8", opacity: 0.65 },
          {
            color: "#0F172A",
            opacity: 1,
            stagger: 0.035,
            ease: "none",
            scrollTrigger: {
              trigger: readWrapRef.current,
              start: "top 86%",
              end: "bottom 78%",
              scrub: 0.4,
            },
          }
        );
      }

      if (readBarRef.current && readWrapRef.current) {
        gsap.fromTo(
          readBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: readWrapRef.current,
              start: "top 86%",
              end: "bottom 78%",
              scrub: 0.4,
            },
          }
        );
      }

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { y: 12 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#FFFFFF] text-[#0F172A] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Eyebrow Bar */}
        <div className="about-reveal flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
            <UserCheck className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>02 • ABOUT ABUBAKAR ZEWAR</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#64748B]">
            <BookOpenCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Scroll to read full story</span>
          </div>
        </div>

        {/* Clean 2-Column Split Layout: Left Portrait | Right All Details with Read Text Effect */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* LEFT SIDE: Crisp Sticky Podium Image */}
          <div className="about-reveal lg:col-span-5 flex flex-col items-center lg:sticky lg:top-20">
            <div
              ref={imageWrapRef}
              className="relative w-full max-w-[360px] lg:max-w-[430px] aspect-[4/5] rounded-3xl overflow-hidden border border-[#E2E8F0] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(15,23,42,0.08)] will-change-transform"
            >
              <img
                src={PERSONAL_INFO.aboutImage}
                alt="Abubakar Zewar (Malik Abubakkar) speaking at tech podium in Islamabad"
                width="768"
                height="1024"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-transparent pointer-events-none" />
              <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-white pointer-events-none">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#93C5FD]">
                  ABUBAKAR ZEWAR
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                  ISLAMABAD • PESHAWAR
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: All Details Together + Word-by-Word Scroll Read Text Effect */}
          <div className="lg:col-span-7 flex flex-col gap-7 text-left">
            <div className="about-reveal">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB] block mb-2">
                SOFTWARE ENGINEER • FREELANCE WEB, APP &amp; AI DEVELOPER
              </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[0.98]">
                ABUBAKAR <span className="text-[#2563EB]">ZEWAR</span>
              </h2>
              <p className="font-sans text-sm sm:text-base font-medium text-[#64748B] mt-2">
                Also known across developer &amp; social communities as{" "}
                <strong className="text-[#0F172A] font-semibold">Malik Abubakkar</strong>
              </p>
            </div>

            {/* Read-Text Narrative Column with Live Vertical Cobalt Reading Rail */}
            <div ref={readWrapRef} className="relative pl-5 sm:pl-6 space-y-5">
              <div
                className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E2E8F0] rounded-full"
                aria-hidden="true"
              />
              <div
                ref={readBarRef}
                className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-gradient-to-b from-[#2563EB] to-[#1E3A8A] rounded-full will-change-transform"
                aria-hidden="true"
              />

              <ReadableTextParagraph
                text={PERSONAL_INFO.aboutStatement}
                className="font-serif italic text-xl sm:text-2xl lg:text-[1.65rem] leading-snug font-medium text-[#0F172A]"
              />

              {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                <ReadableTextParagraph
                  key={idx}
                  text={para}
                  className="font-sans text-base sm:text-[1.06rem] leading-[1.72] font-normal text-[#0F172A]"
                />
              ))}
            </div>

            {/* Education Path — Inline All Together */}
            <div className="about-reveal pt-5 border-t border-[#E2E8F0]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] block mb-3.5">
                ACADEMIC PROGRESSION
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {EDUCATION_STEPS.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-[#DBEAFE] pl-3.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase text-[#1D4ED8] block">
                      {edu.year}
                    </span>
                    <div className="font-sans text-sm font-bold text-[#0F172A] mt-0.5">
                      {edu.title}
                    </div>
                    <div className="font-sans text-xs text-[#64748B] mt-0.5 leading-snug">
                      {edu.school}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Milestones Badges — All Visible Together */}
            <div className="about-reveal pt-4 border-t border-[#E2E8F0]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] block mb-3.5">
                VERIFIED CREDENTIALS &amp; WINS
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {MILESTONE_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <span
                      key={pill.label}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                        pill.dark
                          ? "bg-[#0F172A] text-white border-[#0F172A]"
                          : "bg-[#EFF6FF] text-[#1E3A8A] border-[#DBEAFE]"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${pill.dark ? "text-[#93C5FD]" : "text-[#2563EB]"}`} />
                      <span>{pill.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
