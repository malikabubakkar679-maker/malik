import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import { EDUCATION_TIMELINE, COURSES_AND_CERTS } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsSection() {
  const sectionRef = useRef(null);
  const eduRefs = useRef([]);
  const sliderStageRef = useRef(null);
  const courseRefs = useRef([]);
  const [certView, setCertView] = useState("slider"); // 'slider' | 'grid'
  const [activeCertIdx, setActiveCertIdx] = useState(0);

  const activeCourse = COURSES_AND_CERTS[activeCertIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".edu-head-reveal",
        { y: 24, opacity: 0.12 },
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

      gsap.fromTo(
        eduRefs.current.filter(Boolean),
        { y: 24, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".edu-cards-row",
            start: "top 90%",
            once: true,
          },
        }
      );

      if (certView === "grid") {
        gsap.fromTo(
          courseRefs.current.filter(Boolean),
          { y: 22, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [certView]);

  const changeCertSlide = (nextIdx) => {
    soundEngine.playClick();
    const clamped = (nextIdx + COURSES_AND_CERTS.length) % COURSES_AND_CERTS.length;
    setActiveCertIdx(clamped);
    if (sliderStageRef.current) {
      gsap.fromTo(
        sliderStageRef.current,
        { opacity: 0.25, x: 18 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full bg-[#F8FAFC] text-[#0F172A] py-18 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* PART 1: FORMAL EDUCATION PATH */}
        <div className="edu-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D4ED8] mb-3.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>07 • EDUCATION &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-display text-[1.6rem] sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#0F172A] leading-[1.04]">
              ACADEMIC <span className="text-[#2563EB]">FOUNDATION</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            Formal degree path from <strong className="text-[#0F172A]">Itefaq Model School</strong> and{" "}
            <strong className="text-[#0F172A]">Federal Govt College</strong> to{" "}
            <strong className="text-[#0F172A]">BS Computer Science in Islamabad</strong>.
          </p>
        </div>

        {/* 3-Column Academic Milestone Containers */}
        <div className="edu-cards-row grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-20">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <article
              key={edu.degree}
              ref={(el) => (eduRefs.current[idx] = el)}
              className="group relative rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB] p-6 sm:p-7 shadow-[0_6px_20px_rgba(15,23,42,0.03)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold text-[#2563EB]">
                    {edu.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E40AF]">
                    {edu.badge}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug mb-1.5">
                  {edu.degree}
                </h3>

                <span className="block font-sans text-xs sm:text-sm font-semibold text-[#2563EB] mb-3">
                  {edu.institution}
                </span>

                <p className="text-sm text-[#475569] leading-relaxed mb-5">
                  {edu.highlights}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap gap-1.5">
                {edu.subjects.map((sub) => (
                  <span key={sub} className="notion-prop-pill text-[10px]">
                    {sub}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* PART 2: COURSES & CERTIFICATES INTERACTIVE SLIDER + GRID TOGGLE */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-[#E2E8F0] pt-12 sm:pt-14 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>DIPLOMAS • CERTIFICATES • SPECIALIZATIONS</span>
            </div>
            <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0F172A]">
              COURSES &amp; <span className="text-[#2563EB]">CERTIFICATES</span>
            </h3>
          </div>

          {/* View Switcher */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#FFFFFF] border border-[#E2E8F0] self-start md:self-auto shrink-0">
            <button
              onClick={() => {
                soundEngine.playClick();
                setCertView("slider");
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                certView === "slider" ? "bg-[#2563EB] text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>Slider</span>
            </button>
            <button
              onClick={() => {
                soundEngine.playClick();
                setCertView("grid");
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                certView === "grid" ? "bg-[#2563EB] text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span>All 6 Cards</span>
            </button>
          </div>
        </div>

        {certView === "slider" ? (
          <div className="space-y-5">
            {/* Large Animated Spotlight Certificate Slider */}
            <div
              ref={sliderStageRef}
              className="rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] overflow-hidden shadow-[0_14px_40px_rgba(15,23,42,0.04)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Certificate Crest Image */}
              <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:min-h-[380px] bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0] overflow-hidden">
                <img
                  src={activeCourse.image}
                  alt={activeCourse.title}
                  width="960"
                  height="644"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 border border-[#E2E8F0] font-mono text-[11px] font-bold uppercase text-[#0F172A] shadow-2xs">
                  {activeCourse.year}
                </span>
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#2563EB] text-white font-mono text-[11px] font-bold uppercase shadow-2xs">
                  {activeCourse.grade}
                </span>
              </div>

              {/* Right Certificate Info & Controls */}
              <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                      <Award className="w-4 h-4" />
                      <span>CREDENTIAL 0{activeCertIdx + 1} / 0{COURSES_AND_CERTS.length}</span>
                    </span>
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#2563EB]" />
                  </div>

                  <h4 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#0F172A] leading-snug mb-2">
                    {activeCourse.title}
                  </h4>

                  <span className="block font-mono text-xs sm:text-sm font-semibold text-[#2563EB] mb-5">
                    {activeCourse.issuer}
                  </span>

                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                    {activeCourse.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activeCourse.tags.map((tag) => (
                      <span key={tag} className="notion-prop-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Prev/Next Navigation */}
                <div className="pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {COURSES_AND_CERTS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => changeCertSlide(i)}
                        aria-label={`Certificate slide ${i + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          i === activeCertIdx ? "w-7 bg-[#2563EB]" : "w-2 bg-[#CBD5E1]"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => changeCertSlide(activeCertIdx - 1)}
                      className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#0F172A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous Certificate"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => changeCertSlide(activeCertIdx + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      aria-label="Next Certificate"
                    >
                      <span>Next Cert</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Interactive Certificate Thumbnail Strip */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {COURSES_AND_CERTS.map((c, idx) => {
                const isSelected = idx === activeCertIdx;
                return (
                  <button
                    key={c.id}
                    onClick={() => changeCertSlide(idx)}
                    className={`shrink-0 w-56 sm:w-64 text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? "bg-[#0F172A] text-white border-[#0F172A] shadow-sm"
                        : "bg-[#FFFFFF] text-[#0F172A] border-[#E2E8F0] hover:border-[#2563EB]"
                    }`}
                  >
                    <img
                      src={c.image}
                      alt={c.title}
                      width="48"
                      height="48"
                      className="w-12 h-12 rounded-lg object-cover shrink-0 border border-black/10"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-[9.5px] font-bold uppercase ${
                          isSelected ? "text-[#93C5FD]" : "text-[#2563EB]"
                        }`}
                      >
                        {c.grade}
                      </span>
                      <span className="font-bold text-xs block truncate">{c.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* ALL 6 CERTIFICATES CONTAINER GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {COURSES_AND_CERTS.map((course, idx) => (
              <article
                key={course.id}
                ref={(el) => (courseRefs.current[idx] = el)}
                className="group rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB] overflow-hidden shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_34px_rgba(37,99,235,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-40 sm:h-44 overflow-hidden bg-white border-b border-[#E2E8F0]">
                    <img
                      src={course.image}
                      alt={`${course.title} visual crest`}
                      width="960"
                      height="644"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E2E8F0] font-mono text-[10px] font-bold uppercase text-[#0F172A]">
                      {course.year}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white font-mono text-[10px] font-bold uppercase">
                      {course.grade}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start gap-2.5 mb-2">
                      <Award className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-1" />
                      <div>
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                          {course.title}
                        </h4>
                        <span className="font-mono text-[11px] font-semibold text-[#2563EB] block mt-0.5">
                          {course.issuer}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-3 mb-4">
                      {course.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex flex-wrap gap-1.5">
                    {course.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="notion-prop-pill text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
