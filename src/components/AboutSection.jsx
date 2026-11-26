import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cloud, Cpu, GraduationCap, Award, Briefcase } from "lucide-react";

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
  const [activeStage, setActiveStage] = useState(0);
  const stRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.5}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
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

      // Stage 1 -> Stage 2
      tl.to(stage1Ref.current, { opacity: 0, y: -32, ease: "power2.inOut", duration: 1.1 }, 1.4);
      tl.fromTo(
        stage2Ref.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
        2.6
      );

      // Stage 2 -> Stage 3
      tl.to(stage2Ref.current, { opacity: 0, y: -32, ease: "power2.in", duration: 1.1 }, 4.8);
      tl.fromTo(
        stage3Ref.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
        6.0
      );

      // Stage 3 -> Stage 4
      tl.to(stage3Ref.current, { opacity: 0, y: -32, ease: "power2.in", duration: 1.1 }, 8.2);
      tl.fromTo(
        stage4Ref.current,
        { opacity: 0, y: 28, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.2 },
        9.4
      );

      tl.to({}, { duration: 1.2 });
    }, sectionRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const jumpToStage = (idx) => {
    setActiveStage(idx);
    if (stRef.current) {
      const st = stRef.current;
      const targetY = st.start + (st.end - st.start) * (idx / 3.5);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full h-[100dvh] bg-[#FAF8F5] text-[#16181D] select-none overflow-hidden flex flex-col justify-between py-5 sm:py-8 lg:py-10 px-4 sm:px-8 lg:px-14"
    >
      {/* Clean Top Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DAC6] pb-3 shrink-0">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#A87938]">
          <span className="w-2 h-2 rounded-full bg-[#A87938]" />
          <span>ABOUT ABUBAKAR</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {ABOUT_STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => jumpToStage(idx)}
              className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeStage === idx
                  ? "bg-[#16181D] text-white shadow-2xs"
                  : "bg-white text-[#525560] border border-[#E5DAC6] hover:border-[#A87938]"
              }`}
            >
              {st.id} <span className="hidden sm:inline">• {st.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Clean Split View: Full-Framing Podium Photo + Smooth Story Stages */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-12 min-h-0 my-auto py-2">
        {/* Portrait Pedestal — Clean, Proportional Full Frame */}
        <div className="lg:col-span-5 flex items-center justify-center min-h-0">
          <div
            ref={imageWrapRef}
            className="relative w-full max-w-[235px] sm:max-w-[295px] lg:max-w-[425px] aspect-[4/5] rounded-3xl overflow-hidden border border-[#E5DAC6] bg-[#F5EFE4] shadow-[0_24px_60px_rgba(22,24,29,0.1)] will-change-transform"
          >
            <img
              src="/images/abubakar-podium.jpg"
              alt="Abubakar at Podium"
              className="w-full h-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#16181D]/85 via-[#16181D]/35 to-transparent pointer-events-none" />
            <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-white pointer-events-none">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#F3D79B]">
                MALIK ABUBAKAR
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-wider text-white/85">
                SPEAKER • ENGINEER
              </span>
            </div>
          </div>
        </div>

        {/* Clean Animated Narrative Panel */}
        <div className="lg:col-span-7 relative w-full h-[215px] sm:h-[260px] lg:h-[400px] flex items-center">
          {/* STAGE 1 */}
          <div
            ref={stage1Ref}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              01 // SOFTWARE ENGINEER &amp; TECH SPEAKER
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.65rem] font-black uppercase tracking-tight text-[#16181D] leading-[0.96]">
              I&apos;M <span className="text-[#A87938]">ABUBAKAR</span>
            </h2>
            <p className="font-serif italic text-base sm:text-2xl lg:text-[1.7rem] text-[#3B3E47] mt-3 sm:mt-4 leading-snug max-w-2xl mx-auto lg:mx-0">
              “A 3rd-semester BS Computer Science scholar, Saylor SWE graduate (86.3%), and MERN &amp; AI Engineer turning bold concepts into scalable software.”
            </p>
          </div>

          {/* STAGE 2 */}
          <div
            ref={stage2Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              02 // EDUCATION JOURNEY
            </span>
            <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-[#16181D] leading-snug">
              Itefaq Model → Federal Govt College → National University Islamabad
            </h3>
            <p className="font-sans text-sm sm:text-lg lg:text-xl text-[#454853] mt-3 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Completed Matriculation at <strong className="text-[#16181D]">Itefaq Model School (2023)</strong>, FA/FSc at{" "}
              <strong className="text-[#16181D]">Federal Government College (2023–2025)</strong>, and currently in my{" "}
              <span className="font-bold text-[#A87938]">3rd Semester of BS Computer Science</span> at National University of Pakistan, Islamabad.
            </p>
          </div>

          {/* STAGE 3 */}
          <div
            ref={stage3Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              03 // 3+ YRS WEB &amp; AI • CLOUD • 2+ YRS FREELANCE
            </span>
            <p className="font-sans text-sm sm:text-xl lg:text-[1.45rem] font-medium text-[#2A2C34] leading-[1.48] max-w-2xl mx-auto lg:mx-0">
              With{" "}
              <span className="font-bold text-[#16181D] underline decoration-[#A87938] decoration-2 underline-offset-4">
                3+ years building Web Apps &amp; AI Systems
              </span>
              , <span className="font-bold text-[#A87938]">AWS Cloud Computing</span>, MERN engineering at{" "}
              <span className="font-bold text-[#16181D]">Saylani (SMIT)</span>, and{" "}
              <span className="font-bold text-[#16181D] underline decoration-[#A87938] decoration-2 underline-offset-4">
                2+ years of Freelancing
              </span>{" "}
              — I ship reliable software and win national &amp; global hackathons.
            </p>
          </div>

          {/* STAGE 4 */}
          <div
            ref={stage4Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center items-center lg:items-start text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2.5">
              04 // VERIFIED MILESTONES
            </span>
            <h3 className="font-display text-xl sm:text-3xl lg:text-[2rem] font-extrabold text-[#16181D] mb-4 leading-tight">
              ACADEMIC RIGOR &amp; REAL-WORLD CRAFT.
            </h3>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5DAC6] text-[#16181D] font-semibold text-xs sm:text-sm shadow-2xs">
                <Award className="w-4 h-4 text-[#A87938]" />
                Saylor SWE • 86.3%
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5DAC6] text-[#16181D] font-semibold text-xs sm:text-sm shadow-2xs">
                <Cloud className="w-4 h-4 text-[#A87938]" />
                AWS Cloud Computing
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5DAC6] text-[#16181D] font-semibold text-xs sm:text-sm shadow-2xs">
                <Cpu className="w-4 h-4 text-[#A87938]" />
                1st Place OpenAI / Cerebras
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5DAC6] text-[#16181D] font-semibold text-xs sm:text-sm shadow-2xs">
                <GraduationCap className="w-4 h-4 text-[#A87938]" />
                CIT &amp; DIT • Peshawar
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#16181D] text-white font-semibold text-xs sm:text-sm">
                <Briefcase className="w-4 h-4 text-[#D6A13D]" />
                SMIT MERN &amp; Freelance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Clean Cue */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between border-t border-[#E5DAC6] pt-2.5 font-mono text-[10px] sm:text-xs text-[#686870] shrink-0">
        <span className="font-bold text-[#16181D]">CHAPTER 0{activeStage + 1} / 04</span>
        <span>Keep scrolling to read story</span>
      </div>
    </section>
  );
}
