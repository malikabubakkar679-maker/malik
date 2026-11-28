import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./Hero";
import IntroStatement from "./IntroStatement";
import AboutSection from "./AboutSection";
import FeaturedProjects from "./FeaturedProjects";
import ServicesSection from "./ServicesSection";
import SkillsFigmaSection from "./SkillsFigmaSection";
import ExperienceTimeline from "./ExperienceTimeline";
import CertificationsSection from "./CertificationsSection";
import HackathonsSection from "./HackathonsSection";
import TestimonialsSection from "./TestimonialsSection";
import ConnectSection from "./ConnectSection";
import Footer from "./Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home({ isIntroReady, onOpenInquiry }) {
  const wrapRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={wrapRef} className="home-editorial-wrap relative overflow-x-clip bg-[#FFFFFF]">
      {/* Global Cobalt Blue Scroll Progress Hairline */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[3px] z-[99990] bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0F172A] pointer-events-none origin-left"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      {/* 1. Classic Notion Animated Hero */}
      <Hero isIntroReady={isIntroReady} onOpenInquiry={onOpenInquiry} />

      {/* 2. Scroll-Scrubbed Engineering Statement & Notion KPI Cards */}
      <IntroStatement />

      {/* 3. About Abubakar (Pinned Podium Story on Desktop / Interactive Chapters on Mobile) */}
      <AboutSection />

      {/* 4. Featured Projects (GSAP ScrollTrigger Horizontal Scroll Gallery / Mobile Slider) */}
      <FeaturedProjects />

      {/* 5. Services & Capabilities (Interactive Slider + All-6 Containers) */}
      <ServicesSection onOpenInquiry={onOpenInquiry} />

      {/* 6. Technical Arsenal & Skills Database */}
      <SkillsFigmaSection />

      {/* 7. Experience & Background (GSAP Line-by-Line Reading Effect) */}
      <ExperienceTimeline />

      {/* 8. Academic Foundation & Certificates Slider */}
      <CertificationsSection />

      {/* 9. Hackathons & Podium Wins Slider */}
      <HackathonsSection />

      {/* 10. What Clients Say */}
      <TestimonialsSection onOpenInquiry={onOpenInquiry} />

      {/* 11. Interactive Workspace Connect & Project Form */}
      <ConnectSection />

      {/* 12. Clean Notion Footer */}
      <Footer onOpenInquiry={onOpenInquiry} />
    </main>
  );
}
