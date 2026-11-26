import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Cloud, Database, Cpu, Sparkles, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ReactIcon = () => (
  <svg className="w-5 h-5 text-[#00D8FF]" viewBox="0 0 115.3 100" fill="currentColor">
    <ellipse cx="57.65" cy="50" rx="16.5" ry="50" fill="none" stroke="currentColor" strokeWidth="6" transform="rotate(30 57.65 50)" />
    <ellipse cx="57.65" cy="50" rx="16.5" ry="50" fill="none" stroke="currentColor" strokeWidth="6" transform="rotate(90 57.65 50)" />
    <ellipse cx="57.65" cy="50" rx="16.5" ry="50" fill="none" stroke="currentColor" strokeWidth="6" transform="rotate(150 57.65 50)" />
    <circle cx="57.65" cy="50" r="9" />
  </svg>
);

const NextIcon = () => (
  <svg className="w-5 h-5 text-[#121214]" viewBox="0 0 180 180" fill="none">
    <path d="M52 46V134M128 46V134L68 46" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TSIcon = () => <span className="font-mono font-black text-xs text-[#3178C6] tracking-tighter">TS</span>;
const JSIcon = () => <span className="font-mono font-black text-xs text-[#C69214] tracking-tighter">JS</span>;
const PyIcon = () => <span className="font-mono font-black text-xs text-[#3776AB] tracking-tighter">PY</span>;
const GsapIcon = () => <span className="font-mono font-black text-xs text-[#0A9936] tracking-tighter">GSAP</span>;
const DockerIcon = () => <span className="font-mono font-black text-[10px] text-[#0DB7ED] tracking-tighter">DKR</span>;
const ThreeIcon = () => <span className="font-mono font-black text-xs text-[#121214] tracking-tighter">3D</span>;

const NodeIcon = () => (
  <svg className="w-5 h-5 text-[#539E43]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L3.5 6.9v9.8L12 22l8.5-4.9V6.9L12 2zm6.7 13.7L12 19.5l-6.7-3.8V8.1L12 4.3l6.7 3.8v7.6z" />
  </svg>
);

const TailwindIcon = () => (
  <svg className="w-5 h-5 text-[#0284C7]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
  </svg>
);

const FigmaIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 38 57" fill="none">
    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
  </svg>
);

const SKILLS_DATA = [
  {
    label: "MERN & Web",
    category: "FULL-STACK WEB & MERN",
    skills: [
      { name: "React", level: 96, icon: <ReactIcon />, tag: "Frontend" },
      { name: "Next.js", level: 94, icon: <NextIcon />, tag: "Full-Stack" },
      { name: "Node.js & Express", level: 91, icon: <NodeIcon />, tag: "Backend" },
      { name: "MongoDB", level: 90, icon: <Database className="w-5 h-5 text-[#10B981]" />, tag: "SMIT MERN" },
      { name: "TypeScript", level: 92, icon: <TSIcon />, tag: "Type Safety" },
      { name: "JavaScript (ES6+)", level: 96, icon: <JSIcon />, tag: "Haris & Pro" },
      { name: "TailwindCSS", level: 96, icon: <TailwindIcon />, tag: "Styling" },
      { name: "HTML5 & CSS3", level: 98, icon: <Layers className="w-5 h-5 text-[#A87938]" />, tag: "Foundations" },
    ],
  },
  {
    label: "AI Systems",
    category: "AI & INTELLIGENT SYSTEMS",
    skills: [
      { name: "OpenAI & Cerebras", level: 95, icon: <Cpu className="w-5 h-5 text-[#A87938]" />, tag: "1st Hackathon" },
      { name: "Gemini API", level: 93, icon: <Sparkles className="w-5 h-5 text-[#D6A13D]" />, tag: "LLMs" },
      { name: "RAG & Vector Search", level: 90, icon: <Database className="w-5 h-5 text-[#2563EB]" />, tag: "Retrieval" },
      { name: "Prompt Architecture", level: 96, icon: <Sparkles className="w-5 h-5 text-[#121214]" />, tag: "Engineering" },
      { name: "AI Agents & Tools", level: 91, icon: <Cpu className="w-5 h-5 text-[#121214]" />, tag: "Automation" },
      { name: "Clerk Auth", level: 92, icon: <Layers className="w-5 h-5 text-[#7C3AED]" />, tag: "2nd Hack" },
      { name: "Supabase & Postgres", level: 93, icon: <Database className="w-5 h-5 text-[#10B981]" />, tag: "Realtime DB" },
      { name: "Python Basics", level: 88, icon: <PyIcon />, tag: "BS CS & AI" },
    ],
  },
  {
    label: "AWS & Cloud",
    category: "AWS CLOUD COMPUTING & OPS",
    skills: [
      { name: "AWS Cloud Track", level: 89, icon: <Cloud className="w-5 h-5 text-[#0284C7]" />, tag: "AWS Cloud" },
      { name: "Docker & Containers", level: 88, icon: <DockerIcon />, tag: "Containers" },
      { name: "Software Eng. (SWE)", level: 94, icon: <NextIcon />, tag: "Saylor 86.3%" },
      { name: "PostgreSQL & Prisma", level: 92, icon: <Database className="w-5 h-5 text-[#336791]" />, tag: "SQL" },
      { name: "REST & GraphQL", level: 91, icon: <NodeIcon />, tag: "APIs" },
      { name: "Firebase & Supabase", level: 94, icon: <Layers className="w-5 h-5 text-[#F59E0B]" />, tag: "Cloud BaaS" },
      { name: "Vercel & Edge Deploy", level: 96, icon: <NextIcon />, tag: "Deployment" },
      { name: "Git & CI/CD", level: 92, icon: <TSIcon />, tag: "Workflows" },
    ],
  },
  {
    label: "Design & Media",
    category: "UI/UX, MOTION & MEDIA",
    skills: [
      { name: "GSAP ScrollTrigger", level: 96, icon: <GsapIcon />, tag: "Animation" },
      { name: "Three.js & Canvas", level: 89, icon: <ThreeIcon />, tag: "Interactive" },
      { name: "Figma Design Systems", level: 95, icon: <FigmaIcon />, tag: "UI/UX" },
      { name: "Graphic Design", level: 91, icon: <Sparkles className="w-5 h-5 text-[#A87938]" />, tag: "CIT Peshawar" },
      { name: "Video Editing", level: 89, icon: <Layers className="w-5 h-5 text-[#121214]" />, tag: "Media" },
      { name: "Lenis Smooth Scroll", level: 95, icon: <NextIcon />, tag: "Physics" },
      { name: "Responsive Layouts", level: 98, icon: <TailwindIcon />, tag: "Mobile-1st" },
      { name: "Problem Solving", level: 94, icon: <Cpu className="w-5 h-5 text-[#10B981]" />, tag: "Competitive" },
    ],
  },
];

export default function SkillsFigmaSection() {
  const sectionRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);
  const stage4Ref = useRef(null);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const scrollTriggerInstanceRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 3.0}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(3, Math.floor(self.progress * 4));
            setActiveCategoryIndex(index);
          },
        },
      });

      scrollTriggerInstanceRef.current = tl.scrollTrigger;

      tl.to(stage1Ref.current, { opacity: 0, y: -40, scale: 0.96, ease: "power2.inOut", duration: 1.2 }, 1.5);
      tl.fromTo(stage2Ref.current, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.2 }, 2.8);
      tl.to(stage2Ref.current, { opacity: 0, y: -40, scale: 0.96, ease: "power2.in", duration: 1.2 }, 5.2);
      tl.fromTo(stage3Ref.current, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.2 }, 6.5);
      tl.to(stage3Ref.current, { opacity: 0, y: -40, scale: 0.96, ease: "power2.in", duration: 1.2 }, 8.8);
      tl.fromTo(stage4Ref.current, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.4 }, 10.1);
      tl.to({}, { duration: 1.2 });
    }, sectionRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const handlePillClick = (idx) => {
    setActiveCategoryIndex(idx);
    if (scrollTriggerInstanceRef.current) {
      const st = scrollTriggerInstanceRef.current;
      const targetScroll = st.start + (st.end - st.start) * (idx / 3.6);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const stagesRefs = [stage1Ref, stage2Ref, stage3Ref, stage4Ref];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full h-[100dvh] bg-[#FAF8F5] text-[#121214] select-none overflow-hidden flex flex-col justify-between py-4 sm:py-7 md:py-9 px-4 sm:px-6 md:px-10"
    >
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(232,216,192,0.52)_0%,transparent_72%)] z-0"
        aria-hidden="true"
      />

      {/* 1. TOP HEADER & CATEGORY PILLS */}
      <header className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto shrink-0 mb-2 sm:mb-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#D6A13D]/35 text-neutral-800 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] mb-1.5 shadow-xs">
          <TrendingUp className="w-3.5 h-3.5 text-[#A87938]" />
          <span>TECHNICAL ARSENAL • AI &amp; CLOUD</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-[3.75rem] font-black uppercase tracking-tight text-[#121214] font-display leading-none">
          SKILLS &amp; <span className="text-[#A87938]">STACK</span>
        </h2>

        <p className="text-[11px] sm:text-sm md:text-base font-bold uppercase tracking-[0.24em] text-[#A87938] mt-1 transition-all duration-300">
          {SKILLS_DATA[activeCategoryIndex].category}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 mt-2.5 sm:mt-3.5">
          {SKILLS_DATA.map((cat, idx) => (
            <button
              key={cat.category}
              onClick={() => handlePillClick(idx)}
              className={`px-3 sm:px-4.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategoryIndex === idx
                  ? "bg-[#1A1C23] text-[#FAF7F0] shadow-md ring-1 ring-[#D6A13D]/50"
                  : "bg-[#FFFDF9] text-neutral-700 border border-[#E5DAC6] hover:border-[#D6A13D]/60 hover:text-neutral-900"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* 2. 8 CARDS GRID IN CENTER */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center max-w-6xl mx-auto px-1 sm:px-6 my-auto min-h-0">
        {SKILLS_DATA.map((cat, catIdx) => (
          <div
            key={catIdx}
            ref={stagesRefs[catIdx]}
            style={catIdx !== 0 ? { opacity: 0, pointerEvents: "none" } : undefined}
            className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
          >
            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="group relative rounded-xl sm:rounded-2xl bg-[#FFFDF9] border border-[#E5DAC6] p-3 sm:p-5 lg:p-6 shadow-[0_8px_24px_rgba(32,35,43,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:shadow-[0_14px_34px_rgba(214,161,61,0.18)] hover:border-[#D6A13D]/70 hover:-translate-y-0.5 transition-all duration-300 min-h-[84px] sm:min-h-[126px] lg:min-h-[150px] flex flex-col justify-between overflow-hidden"
                >
                  {/* Top gold accent hairline on hover */}
                  <span className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6A13D] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
                    <div className="w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-lg sm:rounded-2xl bg-[#FAF6EE] border border-[#E5DAC6] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 group-hover:border-[#D6A13D]/50 transition-all duration-300">
                      {skill.icon}
                    </div>

                    <div className="min-w-0">
                      <span className="font-bold text-[11px] sm:text-sm lg:text-base text-[#121214] tracking-tight block truncate">
                        {skill.name}
                      </span>
                      <span className="hidden sm:block font-mono text-[10px] uppercase tracking-wider text-[#A87938]">
                        {skill.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-4">
                    <div className="flex-1 h-1.5 sm:h-2.5 bg-[#E8DDD0] rounded-full overflow-hidden p-[0.5px]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D6A13D] via-[#A87928] to-[#1A1C23] transition-all duration-700 ease-out"
                        style={{
                          width: activeCategoryIndex === catIdx ? `${skill.level}%` : "0%",
                        }}
                      />
                    </div>

                    <span className="font-bold text-[10px] sm:text-sm text-[#121214] font-mono shrink-0">
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3. FOOTER STATUS BAR */}
      <footer className="relative z-20 flex items-center justify-between border-t border-neutral-300/80 pt-2.5 text-[10px] sm:text-xs font-mono text-neutral-500 max-w-6xl w-full mx-auto shrink-0">
        <span className="uppercase tracking-widest font-bold text-neutral-800">
          STAGE 0{activeCategoryIndex + 1} OF 04
        </span>
        <span className="text-neutral-600">Scroll down to cycle through stacks</span>
      </footer>
    </section>
  );
}
