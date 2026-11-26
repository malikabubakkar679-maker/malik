import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./Hero";
import IntroStatement from "./IntroStatement";
import FeaturedProjects from "./FeaturedProjects";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import DarkFeatureSection from "./DarkFeatureSection";
import SkillsFigmaSection from "./SkillsFigmaSection";
import ExperienceTimeline from "./ExperienceTimeline";
import CertificationsSection from "./CertificationsSection";
import HackathonsSection from "./HackathonsSection";
import CreativeProcess from "./CreativeProcess";
import TestimonialsSection from "./TestimonialsSection";
import MotionShowcase from "./MotionShowcase";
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
    <main ref={wrapRef} className="home-editorial-wrap relative overflow-x-clip">
      {/* Global Gold Scroll Progress Hairline */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[3px] z-[99990] bg-gradient-to-r from-[#D6A13D] via-[#A87938] to-[#121214] pointer-events-none origin-left"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      {/* 1. Enlarged Editorial Hero with GSAP Parallax */}
      <Hero isIntroReady={isIntroReady} onOpenInquiry={onOpenInquiry} />

      {/* 2. Scroll-Scrubbed Engineering Statement & Live Count-Up Metrics */}
      <IntroStatement />

      {/* 3. About Abubakar (Pinned Podium Portrait + 4 Chapters) */}
      <AboutSection />

      {/* 4. Featured Projects 3D WebGL Ribbon (Warm Champagne Gold Stage) */}
      <FeaturedProjects />

      {/* 5. Services & Capabilities */}
      <ServicesSection onOpenInquiry={onOpenInquiry} />

      {/* 6. Strategic Dark Feature Contrast Block */}
      <DarkFeatureSection onOpenInquiry={onOpenInquiry} />

      {/* 7. Pinned Technical Arsenal & Skills */}
      <SkillsFigmaSection />

      {/* 8. Experience & Academic Timeline */}
      <ExperienceTimeline />

      {/* 9. Certifications & University Credentials */}
      <CertificationsSection />

      {/* 10. Hackathons, Rapid Sprints & Keynote Speaking */}
      <HackathonsSection />

      {/* 11. 6-Stage Delivery Methodology */}
      <CreativeProcess />

      {/* 12. What Clients Say (Freelance Endorsements) */}
      <TestimonialsSection onOpenInquiry={onOpenInquiry} />

      {/* 13. Kinetic Motion Particle Lab */}
      <MotionShowcase />

      {/* 14. Dedicated Interactive Connect Section */}
      <ConnectSection />

      {/* 15. Editorial Footer */}
      <Footer onOpenInquiry={onOpenInquiry} />
    </main>
  );
}
