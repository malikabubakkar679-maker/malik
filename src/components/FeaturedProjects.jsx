import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2, Layers } from "lucide-react";
import { PROJECTS, CATEGORIES } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProjects() {
  const sectionRef = useRef(null);
  const triggerWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const stRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);

  const filteredProjects =
    selectedCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  // Desktop GSAP ScrollTrigger Pinned Horizontal Scroll
  useEffect(() => {
    const section = sectionRef.current;
    const triggerWrap = triggerWrapRef.current;
    const track = trackRef.current;
    if (!section || !triggerWrap || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        gsap.set(track, { x: 0 });

        const getScrollDistance = () => {
          const totalWidth = track.scrollWidth;
          const viewportWidth = triggerWrap.clientWidth || window.innerWidth;
          return Math.max(0, totalWidth - viewportWidth + 64);
        };

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: triggerWrap,
            start: "top top",
            end: () => `+=${Math.max(420, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setScrollPercent(Math.round(self.progress * 100));
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${Math.max(8, self.progress * 100)}%`;
              }
            },
          },
        });

        stRef.current = tween.scrollTrigger;
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add("(max-width: 767px)", () => {
      stRef.current = null;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".proj-mobile-card",
          { y: 20, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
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

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [selectedCategory, filteredProjects.length]);

  const scrollDesktopByStep = (direction) => {
    soundEngine.playClick();
    if (!stRef.current) return;
    const st = stRef.current;
    const span = st.end - st.start;
    const currentProgress = Math.max(0, Math.min(1, (window.scrollY - st.start) / Math.max(1, span)));
    const step = 1 / Math.max(1, filteredProjects.length - 1);
    const nextProgress = Math.max(0, Math.min(1, currentProgress + direction * step));
    window.scrollTo({
      top: st.start + span * nextProgress,
      behavior: "smooth",
    });
  };

  const scrollMobileTo = (index) => {
    soundEngine.playClick();
    const clamped = Math.max(0, Math.min(filteredProjects.length - 1, index));
    setMobileIdx(clamped);
    const container = mobileTrackRef.current;
    if (container && container.children[clamped]) {
      container.children[clamped].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-[#FFFFFF] text-[#191919] border-b border-[#E7E5E0] overflow-x-clip"
    >
      {/* PINNED DESKTOP & TABLET HORIZONTAL SCROLL WRAPPER */}
      <div
        ref={triggerWrapRef}
        className="w-full md:h-[100dvh] flex flex-col justify-between py-12 md:py-9 px-4 sm:px-8 lg:px-14"
      >
        {/* Top Notion Database Header & Category Filters */}
        <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E7E5E0] pb-4 shrink-0">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F7F6F3] border border-[#E7E5E0] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#B07D32] mb-2.5">
              <Layers className="w-3.5 h-3.5" />
              <span>03 • HORIZONTAL GALLERY • {filteredProjects.length} BUILDS</span>
            </div>
            <h2 className="font-display text-[1.65rem] sm:text-4xl lg:text-[3.1rem] font-black uppercase tracking-tight text-[#191919] leading-tight">
              FEATURED <span className="text-[#B07D32]">PROJECTS</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedCategory(cat);
                    setMobileIdx(0);
                  }}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-lg font-mono text-[10.5px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    active
                      ? "bg-[#191919] text-white border-[#191919] shadow-2xs"
                      : "bg-[#F7F6F3] text-[#5C5A55] border-[#E7E5E0] hover:border-[#B07D32] hover:text-[#191919]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP HORIZONTAL TRACK (>= 768px) */}
        <div className="hidden md:flex relative flex-1 items-center overflow-hidden my-auto py-4">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 lg:gap-8 pl-2 sm:pl-6 lg:pl-14 pr-16 will-change-transform"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onMouseEnter={() => soundEngine.playHover()}
                className="group w-[410px] lg:w-[480px] shrink-0 rounded-2xl bg-[#F7F6F3] hover:bg-white border border-[#E7E5E0] hover:border-[#B07D32] shadow-[0_10px_30px_rgba(25,25,25,0.04)] hover:shadow-[0_22px_48px_rgba(25,25,25,0.09)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Notion Database Card Preview Header */}
                  <div className="px-5 py-3 border-b border-[#E7E5E0] bg-white/80 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B07D32]">
                      {project.number} // {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[#F7F6F3] border border-[#E7E5E0] font-mono text-[10px] font-semibold text-[#5C5A55]">
                      {project.year} • {project.timeline}
                    </span>
                  </div>

                  {/* Screenshot Visual */}
                  <div className="relative h-52 lg:h-60 overflow-hidden bg-[#EFECE6] border-b border-[#E7E5E0]">
                    <img
                      src={project.previewImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="eager"
                    />
                    {project.metrics?.[0] && (
                      <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-[#FFFFFF]/94 backdrop-blur-sm border border-[#E7E5E0] shadow-xs">
                        <span className="font-mono text-[10px] font-bold text-[#191919]">
                          {project.metrics[0].value} {project.metrics[0].label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Narrative Content */}
                  <div className="p-5 lg:p-6">
                    <h3 className="font-serif text-xl lg:text-2xl font-bold text-[#191919] leading-snug mb-1.5 group-hover:text-[#B07D32] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-[#5C5A55] leading-relaxed line-clamp-2 mb-4">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="notion-prop-pill text-[10.5px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 lg:px-6 py-4 bg-white/80 border-t border-[#E7E5E0] flex items-center justify-between gap-3">
                  <Link
                    to={`/work/${project.slug}`}
                    onClick={() => soundEngine.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#191919] hover:text-[#B07D32] transition-colors"
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-[#B07D32]" />
                    <span>Case Study →</span>
                  </Link>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#191919] hover:bg-[#B07D32] text-white text-[11px] font-mono font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* MOBILE SWIPEABLE HORIZONTAL SLIDER (< 768px) */}
        <div className="md:hidden mt-6">
          <div
            ref={mobileTrackRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.scrollWidth > el.clientWidth) {
                const approx = Math.round(
                  (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * (filteredProjects.length - 1)
                );
                setMobileIdx(approx);
              }
            }}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="proj-mobile-card w-[86vw] max-w-[360px] shrink-0 snap-center rounded-2xl bg-[#F7F6F3] border border-[#E7E5E0] shadow-xs flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="px-4 py-2.5 border-b border-[#E7E5E0] bg-white flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-bold text-[#B07D32]">
                      {project.number} • {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#5C5A55]">{project.year}</span>
                  </div>

                  <div className="h-44 overflow-hidden bg-[#EFECE6] border-b border-[#E7E5E0]">
                    <img
                      src={project.previewImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="font-serif text-xl font-bold text-[#191919] leading-snug mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#5C5A55] leading-relaxed mb-3 line-clamp-3">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="notion-prop-pill text-[10px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 bg-white border-t border-[#E7E5E0] flex items-center justify-between gap-2">
                  <Link
                    to={`/work/${project.slug}`}
                    className="font-mono text-[11px] font-bold uppercase text-[#191919]"
                  >
                    Case Study →
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#191919] text-white font-mono text-[10.5px] font-bold uppercase"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Slider Controls */}
          <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-[#E7E5E0]">
            <div className="flex items-center gap-1.5">
              {filteredProjects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollMobileTo(i)}
                  aria-label={`Project ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === mobileIdx ? "w-6 bg-[#B07D32]" : "w-2 bg-[#D6D3CE]"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollMobileTo(mobileIdx - 1)}
                className="w-9 h-9 rounded-lg border border-[#E7E5E0] bg-[#F7F6F3] flex items-center justify-center cursor-pointer"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollMobileTo(mobileIdx + 1)}
                className="w-9 h-9 rounded-lg bg-[#191919] text-white flex items-center justify-center cursor-pointer"
                aria-label="Next project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP BOTTOM PROGRESS & STEP CONTROLS */}
        <div className="hidden md:flex max-w-7xl w-full mx-auto items-center justify-between gap-4 border-t border-[#E7E5E0] pt-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-[#191919]">
              HORIZONTAL SCROLL • {scrollPercent}%
            </span>
            <div className="w-36 lg:w-52 h-1.5 rounded-full bg-[#EFECE6] overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-[#B07D32] rounded-full transition-all duration-150"
                style={{ width: "12%" }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollDesktopByStep(-1)}
              className="w-9 h-9 rounded-lg border border-[#E7E5E0] bg-[#F7F6F3] hover:bg-[#191919] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll projects left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollDesktopByStep(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191919] hover:bg-[#B07D32] text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              aria-label="Scroll projects right"
            >
              <span>Next Card</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
