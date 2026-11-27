import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Cloud,
  Cpu,
  GraduationCap,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  UserCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_STAGES = [
  { id: "01", label: "Identity" },
  { id: "02", label: "Education" },
  { id: "03", label: "Web, AI & Cloud" },
  { id: "04", label: "Credentials" },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);
  const stage4Ref = useRef(null);
  const mobileCardRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [mobileStage, setMobileStage] = useState(0);
  const stRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Pinned interactive ScrollTrigger narrative
    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * 4));
              setActiveStage(idx);
            },
          },
        });

        stRef.current = tl.scrollTrigger;

        tl.to(imageWrapRef.current, { y: -12, scale: 1.02, ease: "none", duration: 12 }, 0);

        tl.to(stage1Ref.current, { opacity: 0, y: -28, ease: "power2.inOut", duration: 1.1 }, 1.4);
        tl.fromTo(
          stage2Ref.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
          2.6
        );

        tl.to(stage2Ref.current, { opacity: 0, y: -28, ease: "power2.in", duration: 1.1 }, 4.8);
        tl.fromTo(
          stage3Ref.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
          6.0
        );

        tl.to(stage3Ref.current, { opacity: 0, y: -28, ease: "power2.in", duration: 1.1 }, 8.2);
        tl.fromTo(
          stage4Ref.current,
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.2 },
          9.4
        );

        tl.to({}, { duration: 1.2 });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile/Tablet (< 1024px): Crisp unpinned scroll entrance with zero clipping
    mm.add("(max-width: 1023px)", () => {
      stRef.current = null;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".about-mobile-reveal",
          { y: 24, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          }
        );
      }, sectionRef);
      return () => ctx.revert();
    });

    const timer = setTimeout(() => ScrollTrigger.refresh(), 260);
    return () => {
      clearTimeout(timer);
      mm.revert();
    };
  }, []);

  const jumpToDesktopStage = (idx) => {
    setActiveStage(idx);
    if (stRef.current) {
      const st = stRef.current;
      const targetY = st.start + (st.end - st.start) * (idx / 3.5);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const switchMobileStage = (idx) => {
    setMobileStage(idx);
    if (mobileCardRef.current) {
      gsap.fromTo(
        mobileCardRef.current,
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full lg:h-[100dvh] bg-[#F7F6F3] text-[#191919] select-none lg:overflow-hidden flex flex-col justify-between py-14 sm:py-16 lg:py-9 px-4 sm:px-8 lg:px-14 border-b border-[#E7E5E0]"
    >
      {/* Top Notion Workspace Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E7E5E0] pb-3.5 shrink-0 mb-6 lg:mb-0">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#B07D32]">
          <UserCheck className="w-3.5 h-3.5" />
          <span>02 • ABOUT ABUBAKAR ZEWAR</span>
        </div>

        {/* Desktop clickable chapter bar */}
        <div className="hidden lg:flex items-center gap-2">
          {ABOUT_STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => jumpToDesktopStage(idx)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeStage === idx
                  ? "bg-[#191919] text-white border-[#191919] shadow-2xs"
                  : "bg-white text-[#5C5A55] border-[#E7E5E0] hover:border-[#B07D32]"
              }`}
            >
              {st.id} • {st.label}
            </button>
          ))}
        </div>

        {/* Mobile clickable chapter bar */}
        <div className="flex lg:hidden items-center gap-1.5 flex-wrap">
          {ABOUT_STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => switchMobileStage(idx)}
              className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                mobileStage === idx
                  ? "bg-[#191919] text-white border-[#191919]"
                  : "bg-white text-[#5C5A55] border-[#E7E5E0]"
              }`}
            >
              {st.id}
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP PINNED SPLIT STAGE (>= 1024px) */}
      <div className="hidden lg:grid relative z-10 w-full max-w-7xl mx-auto flex-1 grid-cols-12 items-center gap-12 min-h-0 my-auto py-3">
        {/* Left: Notion Portrait Frame + Meta Table */}
        <div className="col-span-5 flex flex-col items-center justify-center min-h-0">
          <div
            ref={imageWrapRef}
            className="relative w-full max-w-[400px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#E7E5E0] bg-white shadow-[0_20px_50px_rgba(25,25,25,0.08)] will-change-transform"
          >
            <img
              src="/images/abubakar-podium.jpg"
              alt="Abubakar Zewar speaking at podium"
              className="w-full h-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#191919]/88 via-[#191919]/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between text-white pointer-events-none">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#F3D79B]">
                ABUBAKAR ZEWAR
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                ISLAMABAD • PESHAWAR
              </span>
            </div>
          </div>
        </div>

        {/* Right: 4 Crossfading Narrative Blocks */}
        <div className="col-span-7 relative w-full h-[400px] flex items-center">
          {/* STAGE 1 */}
          <div
            ref={stage1Ref}
            className="absolute inset-0 flex flex-col justify-center text-left will-change-transform"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#B07D32] mb-2.5">
              01 // SOFTWARE ENGINEER &amp; TECH SPEAKER
            </span>
            <h2 className="font-display text-[3.1rem] xl:text-[3.5rem] font-black uppercase tracking-tight text-[#191919] leading-[0.96]">
              ABUBAKAR <span className="text-[#B07D32]">ZEWAR</span>
            </h2>
            <div className="mt-5 p-6 rounded-2xl bg-white border border-[#E7E5E0] shadow-2xs max-w-2xl">
              <p className="font-serif italic text-[1.6rem] text-[#2F2E2B] leading-snug">
                “3rd-semester BS Computer Science scholar, Saylor SWE graduate (86.3%), and Freelance Web, App &amp; AI Engineer — also known online as Malik Abubakkar.”
              </p>
            </div>
          </div>

          {/* STAGE 2 */}
          <div
            ref={stage2Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-left will-change-transform"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#B07D32] mb-2.5">
              02 // ACADEMIC TRAJECTORY
            </span>
            <h3 className="font-serif text-4xl font-bold text-[#191919] leading-snug mb-4">
              Itefaq Model → Federal Govt College → National University Islamabad
            </h3>
            <div className="p-6 rounded-2xl bg-white border border-[#E7E5E0] shadow-2xs max-w-2xl">
              <p className="font-sans text-lg text-[#5C5A55] leading-relaxed">
                Completed Matriculation at <strong className="text-[#191919]">Itefaq Model School (2023)</strong>, FA/FSc at{" "}
                <strong className="text-[#191919]">Federal Government College (2023–2025)</strong>, and currently studying in my{" "}
                <span className="font-bold text-[#B07D32]">3rd Semester of BS Computer Science</span> at National University of Pakistan, Islamabad.
              </p>
            </div>
          </div>

          {/* STAGE 3 */}
          <div
            ref={stage3Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-left will-change-transform"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#B07D32] mb-2.5">
              03 // 3+ YRS WEB &amp; AI • AWS CLOUD • 2+ YRS FREELANCE
            </span>
            <div className="p-6 rounded-2xl bg-white border border-[#E7E5E0] shadow-2xs max-w-2xl">
              <p className="font-sans text-[1.4rem] font-medium text-[#191919] leading-[1.52]">
                With{" "}
                <span className="font-bold underline decoration-[#B07D32] decoration-2 underline-offset-4">
                  3+ years building Web Apps &amp; AI Systems
                </span>
                , <span className="font-bold text-[#B07D32]">AWS Cloud Computing</span>, MERN engineering at{" "}
                <span className="font-bold">Saylani (SMIT)</span>, and{" "}
                <span className="font-bold underline decoration-[#B07D32] decoration-2 underline-offset-4">
                  2+ years of Freelancing
                </span>{" "}
                — I ship fast digital products and win national &amp; global hackathons.
              </p>
            </div>
          </div>

          {/* STAGE 4 */}
          <div
            ref={stage4Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center items-start text-left will-change-transform"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#B07D32] mb-2.5">
              04 // VERIFIED MILESTONES
            </span>
            <h3 className="font-display text-[2.1rem] font-extrabold text-[#191919] mb-5 leading-tight">
              ACADEMIC RIGOR &amp; REAL-WORLD CRAFT.
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#191919] font-semibold text-sm shadow-2xs">
                <Award className="w-4 h-4 text-[#B07D32]" />
                Saylor SWE • 86.3%
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#191919] font-semibold text-sm shadow-2xs">
                <Cloud className="w-4 h-4 text-[#B07D32]" />
                AWS Cloud Computing
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#191919] font-semibold text-sm shadow-2xs">
                <Cpu className="w-4 h-4 text-[#B07D32]" />
                1st Place OpenAI / Cerebras
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E0] text-[#191919] font-semibold text-sm shadow-2xs">
                <GraduationCap className="w-4 h-4 text-[#B07D32]" />
                CIT &amp; DIT • Peshawar
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191919] text-white font-semibold text-sm">
                <Briefcase className="w-4 h-4 text-[#D69E4E]" />
                SMIT MERN &amp; Freelance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET RESPONSIVE STAGE (< 1024px) — ZERO CLIPPING */}
      <div className="lg:hidden relative z-10 w-full max-w-2xl mx-auto flex flex-col gap-5">
        <div className="about-mobile-reveal flex justify-center">
          <div className="relative w-full max-w-[270px] sm:max-w-[310px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#E7E5E0] bg-white shadow-[0_16px_40px_rgba(25,25,25,0.08)]">
            <img
              src="/images/abubakar-podium.jpg"
              alt="Abubakar Zewar at Podium"
              className="w-full h-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#191919]/85 via-[#191919]/35 to-transparent" />
            <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-white">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F3D79B]">
                ABUBAKAR ZEWAR
              </span>
              <span className="font-mono text-[9.5px] uppercase text-white/85">
                ENGINEER • SPEAKER
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Notion Story Switcher Container */}
        <div
          ref={mobileCardRef}
          className="about-mobile-reveal rounded-2xl bg-white border border-[#E7E5E0] p-5 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.04)]"
        >
          {mobileStage === 0 && (
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B07D32] block mb-2">
                01 // SOFTWARE ENGINEER
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-[#191919] mb-2.5">
                ABUBAKAR <span className="text-[#B07D32]">ZEWAR</span>
              </h2>
              <p className="font-serif italic text-base sm:text-lg text-[#5C5A55] leading-relaxed">
                “3rd-semester BS Computer Science scholar, Saylor SWE graduate (86.3%), and Freelance Web, App &amp; AI Engineer — also known online as Malik Abubakkar.”
              </p>
            </div>
          )}

          {mobileStage === 1 && (
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B07D32] block mb-2">
                02 // EDUCATION PATH
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#191919] mb-2.5">
                Itefaq → Federal Govt College → National University
              </h3>
              <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed">
                Matriculation at <strong className="text-[#191919]">Itefaq Model School (2023)</strong>, FA/FSc at{" "}
                <strong className="text-[#191919]">Federal Government College (2023–2025)</strong>, and currently in my{" "}
                <strong className="text-[#B07D32]">3rd Semester BS Computer Science</strong> at National University of Pakistan, Islamabad.
              </p>
            </div>
          )}

          {mobileStage === 2 && (
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B07D32] block mb-2">
                03 // 3+ YRS WEB &amp; AI • FREELANCE
              </span>
              <p className="text-sm sm:text-base text-[#191919] leading-relaxed">
                <strong>3+ years</strong> building Web Apps &amp; AI Systems,{" "}
                <strong className="text-[#B07D32]">AWS Cloud Computing</strong>, MERN engineering at{" "}
                <strong>Saylani (SMIT)</strong>, and <strong>2+ years</strong> of global freelancing — shipping clean digital products.
              </p>
            </div>
          )}

          {mobileStage === 3 && (
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B07D32] block mb-3">
                04 // VERIFIED MILESTONES
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="notion-prop-pill">
                  <Award className="w-3.5 h-3.5 text-[#B07D32]" />
                  Saylor SWE • 86.3%
                </span>
                <span className="notion-prop-pill">
                  <Cloud className="w-3.5 h-3.5 text-[#B07D32]" />
                  AWS Cloud Computing
                </span>
                <span className="notion-prop-pill">
                  <Cpu className="w-3.5 h-3.5 text-[#B07D32]" />
                  1st Cerebras / OpenAI
                </span>
                <span className="notion-prop-pill">
                  <GraduationCap className="w-3.5 h-3.5 text-[#B07D32]" />
                  CIT &amp; DIT Peshawar
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#191919] text-white font-mono text-xs font-semibold">
                  <Briefcase className="w-3.5 h-3.5 text-[#D69E4E]" />
                  SMIT MERN &amp; Freelance
                </span>
              </div>
            </div>
          )}

          {/* Mobile Prev/Next Chapter Bar */}
          <div className="mt-5 pt-4 border-t border-[#E7E5E0] flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold text-[#5C5A55]">
              CHAPTER 0{mobileStage + 1} / 04
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => switchMobileStage(mobileStage === 0 ? 3 : mobileStage - 1)}
                className="w-9 h-9 rounded-lg border border-[#E7E5E0] bg-[#F7F6F3] flex items-center justify-center text-[#191919] cursor-pointer"
                aria-label="Previous about chapter"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => switchMobileStage((mobileStage + 1) % 4)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#191919] text-white font-mono text-[11px] font-bold uppercase cursor-pointer"
                aria-label="Next about chapter"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Bottom Chapter Indicator */}
      <div className="hidden lg:flex relative z-20 w-full max-w-7xl mx-auto items-center justify-between border-t border-[#E7E5E0] pt-3 font-mono text-xs text-[#5C5A55] shrink-0">
        <span className="font-bold text-[#191919]">CHAPTER 0{activeStage + 1} / 04</span>
        <span>Keep scrolling to advance chapters</span>
      </div>
    </section>
  );
}
