import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap, BookOpen, CheckCircle2 } from "lucide-react";
import { EDUCATION_TIMELINE, COURSES_AND_CERTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsSection() {
  const sectionRef = useRef(null);
  const eduRefs = useRef([]);
  const courseRefs = useRef([]);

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
        { y: 26, opacity: 0.15 },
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

      gsap.fromTo(
        courseRefs.current.filter(Boolean),
        { y: 28, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".courses-grid-wrap",
            start: "top 90%",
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
      className="relative w-full bg-[#FAF8F5] text-[#16181D] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-t border-[#E5DAC6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* PART 1: FORMAL EDUCATION PATH */}
        <div className="edu-head-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5DAC6] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-3.5 shadow-2xs">
              <GraduationCap className="w-3.5 h-3.5 text-[#A87938]" />
              <span>EDUCATION &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-[#16181D] leading-[1.02]">
              ACADEMIC <span className="text-[#A87938]">FOUNDATION</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#525560] max-w-md leading-relaxed">
            Formal degree path from <strong className="text-[#16181D]">Itefaq Model School</strong> and{" "}
            <strong className="text-[#16181D]">Federal Govt College</strong> to{" "}
            <strong className="text-[#16181D]">BS Computer Science in Islamabad</strong>.
          </p>
        </div>

        {/* 3-Column Academic Milestone Cards */}
        <div className="edu-cards-row grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-20">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <article
              key={edu.degree}
              ref={(el) => (eduRefs.current[idx] = el)}
              className="group relative rounded-3xl bg-white border border-[#E5DAC6] p-6 sm:p-7 shadow-[0_8px_24px_rgba(22,24,29,0.03)] hover:border-[#A87938] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold text-[#A87938]">
                    {edu.period}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF5EC] border border-[#E5DAC6] font-mono text-[10px] font-bold uppercase tracking-wider text-[#16181D]">
                    {edu.badge}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#16181D] leading-snug mb-1.5">
                  {edu.degree}
                </h3>

                <span className="block font-sans text-xs sm:text-sm font-semibold text-[#A87938] mb-3">
                  {edu.institution}
                </span>

                <p className="text-sm text-[#525560] leading-relaxed mb-5">
                  {edu.highlights}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0E6D5] flex flex-wrap gap-1.5">
                {edu.subjects.map((sub) => (
                  <span
                    key={sub}
                    className="px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#E5DAC6] font-mono text-[10px] font-semibold text-[#2E3038]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* PART 2: SPECIALIZED COURSES & CERTIFICATIONS */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#E5DAC6] pt-12 sm:pt-14 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>DIPLOMAS • CERTIFICATES • SPECIALIZATIONS</span>
            </div>
            <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#16181D]">
              COURSES &amp; <span className="text-[#A87938]">CERTIFICATES</span>
            </h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#525560]">
            Saylor (86.3%) • AWS Cloud • SMIT MERN • Peshawar CIT/DIT
          </span>
        </div>

        {/* Clean Unified 3-Col Courses Grid with Visual Crest Thumbnails */}
        <div className="courses-grid-wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {COURSES_AND_CERTS.map((course, idx) => (
            <article
              key={course.id}
              ref={(el) => (courseRefs.current[idx] = el)}
              className="group rounded-3xl bg-white border border-[#E5DAC6] overflow-hidden shadow-[0_8px_26px_rgba(22,24,29,0.03)] hover:border-[#A87938] hover:shadow-[0_16px_38px_rgba(168,121,56,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Clean Certificate / Course Artwork Preview */}
                <div className="relative w-full h-40 sm:h-44 overflow-hidden bg-[#F5EFE4] border-b border-[#E5DAC6]">
                  <img
                    src={course.image}
                    alt={`${course.title} visual crest`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E5DAC6] font-mono text-[10px] font-bold uppercase tracking-wider text-[#16181D] shadow-2xs">
                    {course.year}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#A87938] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                    {course.grade}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-2.5 mb-2">
                    <Award className="w-4.5 h-4.5 text-[#A87938] shrink-0 mt-1" />
                    <div>
                      <h4 className="font-serif text-lg sm:text-xl font-bold text-[#16181D] leading-snug">
                        {course.title}
                      </h4>
                      <span className="font-mono text-[11px] font-semibold text-[#A87938] block mt-0.5">
                        {course.issuer}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#525560] leading-relaxed mt-3 mb-4">
                    {course.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#F4EDE0] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex flex-wrap gap-1.5">
                  {course.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DAC6] font-mono text-[10px] font-semibold text-[#2E3038]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#A87938] shrink-0" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
