/**
 * Pure White & Emerald Editorial Hero Section
 * - Crisp Pure White (#FFFFFF) canvas with ultra-soft emerald atmospheric depth
 * - Floating white pill navigation with active emerald indicator
 * - Prominent centered cutout portrait with soft mint halo
 * - Boxless right-column editorial statement ("Turning Ideas Into Reality.")
 * - Bottom-right radial social hub (GitHub, LinkedIn, Instagram, Facebook, WhatsApp, Email)
 */

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Share2, Sparkles, X } from "lucide-react";
import Logo from "./Logo";

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.7.75-1.7 1.7 0 .94.75 1.7 1.7 1.7.94 0 1.7-.76 1.7-1.7 0-.95-.76-1.7-1.7-1.7z" />
  </svg>
);

const InstagramIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const WhatsappIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const MailIcon = ({ className = "w-4.5 h-4.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const FourPointStar = ({ className = "w-4 h-4 text-[#2563EB]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
  </svg>
);

const NAV_LINKS = [
  { label: "Home", href: "#hero", active: true },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certifications" },
  { label: "Connect", href: "#connect" },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/malikabubakkar523-eng",
    icon: GithubIcon,
    colorClass: "text-[#0F172A] hover:bg-[#0F172A] hover:text-white",
    arcOffset: "translate(-84px, 0px)",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/malik-abubakkar-936b33449",
    icon: LinkedinIcon,
    colorClass: "text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
    arcOffset: "translate(-75px, -37px)",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/malikabubakkar768",
    icon: InstagramIcon,
    colorClass: "text-[#E1306C] hover:bg-[#E1306C] hover:text-white",
    arcOffset: "translate(-52px, -66px)",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/malikabbakkar",
    icon: FacebookIcon,
    colorClass: "text-[#1877F2] hover:bg-[#1877F2] hover:text-white",
    arcOffset: "translate(-17px, -82px)",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/923258740212",
    icon: WhatsappIcon,
    colorClass: "text-[#2563EB] hover:bg-[#2563EB] hover:text-white",
    arcOffset: "translate(20px, -81px)",
  },
  {
    name: "Email",
    href: "mailto:malikabubakkar523@gmail.com",
    icon: MailIcon,
    colorClass: "text-[#0F172A] hover:bg-[#0F172A] hover:text-white",
    arcOffset: "translate(54px, -64px)",
  },
];

export default function Hero({ onOpenInquiry }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSocialOpen, setIsSocialOpen] = useState(true);

  const heroRef = useRef(null);
  const waveCanvasRef = useRef(null);
  const portraitWrapRef = useRef(null);

  // Subtle Whisper-Light Emerald Wave Canvas on Pure White Background
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = null;
    let isHeroVisible = true;
    let w = (canvas.width = section.clientWidth || window.innerWidth);
    let h = (canvas.height = section.clientHeight || window.innerHeight);

    const mouse = {
      x: w * 0.5,
      y: h * 0.5,
      targetX: w * 0.5,
      targetY: h * 0.5,
      active: false,
    };

    const handleResize = () => {
      if (!section) return;
      w = canvas.width = section.clientWidth || window.innerWidth;
      h = canvas.height = section.clientHeight || window.innerHeight;
    };

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleTouchMove = (e) => {
      if (!e.touches[0]) return;
      const rect = section.getBoundingClientRect();
      mouse.targetX = e.touches[0].clientX - rect.left;
      mouse.targetY = e.touches[0].clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave);

    const waveConfigs = [
      { baseY: 0.82, amp: 14, freq: 0.0026, speed: 0.01, color: "rgba(37, 99, 235, 0.055)", width: 1.2 },
      { baseY: 0.89, amp: 18, freq: 0.0021, speed: 0.008, color: "rgba(59, 130, 246, 0.075)", width: 1.4 },
    ];

    let phase = 0;

    const draw = () => {
      animId = null;
      ctx.clearRect(0, 0, w, h);
      if (!prefersReduced) phase += 1;

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const influenceRadius = Math.min(240, w * 0.32);
      const influenceRadiusSq = influenceRadius * influenceRadius;
      const stepX = w < 640 ? 22 : 16;

      waveConfigs.forEach((wc, wi) => {
        ctx.beginPath();
        ctx.lineWidth = wc.width;
        ctx.strokeStyle = wc.color;

        const basePy = h * wc.baseY;
        const dy = basePy - mouse.y;
        const dySq = dy * dy;

        for (let x = 0; x <= w; x += stepX) {
          const sine1 = Math.sin(x * wc.freq + phase * wc.speed + wi * 1.1) * wc.amp;
          const sine2 = Math.cos(x * wc.freq * 0.6 - phase * wc.speed * 0.7 + wi) * (wc.amp * 0.4);

          let cursorPull = 0;
          const dx = x - mouse.x;
          if (Math.abs(dx) < influenceRadius) {
            const distSq = dx * dx + dySq;
            if (distSq < influenceRadiusSq) {
              const norm = 1 - Math.sqrt(distSq) / influenceRadius;
              const sign = mouse.y > basePy ? -1 : 1;
              cursorPull = sign * norm * norm * (mouse.active ? 28 : 10);
            }
          }

          const y = basePy + sine1 + sine2 + cursorPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      if (!prefersReduced && isHeroVisible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const startWave = () => {
      if (!animId && !prefersReduced && isHeroVisible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              isHeroVisible = entry.isIntersecting;
              if (isHeroVisible) startWave();
              else if (animId) {
                cancelAnimationFrame(animId);
                animId = null;
              }
            },
            { threshold: 0.01 }
          )
        : null;

    observer?.observe(section);

    const handleVisibility = () => {
      if (!document.hidden && isHeroVisible) startWave();
      else if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    draw();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // Crisp GSAP Entrance & Portrait Parallax
  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-mask-line",
        { yPercent: 32, opacity: 0.85 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".hero-stagger-in",
        { y: 12, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.52,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".hero-portrait-reveal",
        { y: 16, opacity: 0.92, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    if (!targetId.startsWith("#")) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (targetId === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[100dvh] bg-[#FFFFFF] text-[#0F172A] select-none overflow-hidden flex flex-col justify-between"
    >
      {/* Ultra-Subtle Pure White Emerald Accent Wave Canvas */}
      <canvas
        ref={waveCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* TOP FLOATING HEADER */}
      <header className="relative z-40 w-full shrink-0 pt-3 sm:pt-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-2 flex items-center justify-between gap-4">
          {/* Left: Crisp Dark + Emerald AZ Logo */}
          <div className="hero-stagger-in flex items-center shrink-0">
            <a
              href="/"
              className="inline-flex items-center group transition-transform duration-300 hover:scale-105"
              aria-label="Abubakar Zewar — Home"
              title="Abubakar Zewar"
            >
              <Logo
                monogramOnly
                bgStroke="#FFFFFF"
                colorM="#0F172A"
                colorA="#2563EB"
                className="w-12 sm:w-14 md:w-15 h-auto transition-transform duration-300"
              />
              <span className="sr-only">Abubakar Zewar</span>
            </a>
          </div>

          {/* Center Floating White Pill Navigation (Desktop & Tablet >= 768px) */}
          <nav
            className="hero-stagger-in hidden md:flex items-center gap-1 lg:gap-1.5 px-2 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E2E8F0]/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link, idx) => {
              // On tablet md (768px), keep 6 concise items so zero crowding
              const hideOnMd = idx === 5 ? "hidden lg:inline-flex" : "inline-flex";
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`${hideOnMd} items-center px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    link.active
                      ? "bg-[#2563EB] text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)]"
                      : "text-[#334155] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Let's Talk Pill CTA + Mobile Hamburger */}
          <div className="hero-stagger-in flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                if (onOpenInquiry) onOpenInquiry();
                else document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white text-xs lg:text-[13px] font-semibold transition-all duration-300 shadow-[0_8px_22px_rgba(15,23,42,0.18)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>Let&apos;s Talk</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs flex items-center justify-center text-[#0F172A]"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-4 h-3.5 flex flex-col justify-between">
                <span
                  className={`block h-[2px] w-full bg-[#0F172A] transition-transform duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-[#0F172A] transition-opacity duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-[#0F172A] transition-transform duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[68px] z-50 bg-[#FFFFFF] px-6 py-7 flex flex-col justify-between border-t border-[#E2E8F0] overflow-y-auto">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#2563EB] block mb-4">
              NAVIGATION
            </span>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-lg font-sans font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors py-3 px-4 rounded-2xl hover:bg-[#EFF6FF] border border-transparent hover:border-[#DBEAFE] flex items-center justify-between"
                >
                  <span>
                    <span className="font-mono text-xs text-[#2563EB] mr-3">0{idx + 1}</span>
                    {link.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#2563EB]" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0] space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "me noopener noreferrer" : undefined}
                    className={`w-10 h-10 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs transition-all flex items-center justify-center ${item.colorClass}`}
                    aria-label={item.name}
                    title={item.name}
                  >
                    <item.icon className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenInquiry) onOpenInquiry();
              }}
              className="w-full py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer shadow-sm"
            >
              Let&apos;s Talk →
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP & TABLET STAGE (>= 768px) */}
      <div className="hidden md:grid relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid-cols-12 items-center gap-4 lg:gap-6 min-h-0 py-4">
        {/* LEFT COLUMN: Clean Identity & Action Pills */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left min-w-0">
          <span className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-semibold text-[#1D4ED8] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            Available for Work
          </span>

          <span className="hero-stagger-in block font-sans font-medium text-xl lg:text-2xl text-[#64748B] leading-none mb-2">
            Hi, I&apos;m
          </span>

          <h1 className="font-sans leading-[1.02] tracking-tight mb-3 w-full">
            <span className="block overflow-hidden">
              <span className="hero-mask-line block text-[2.7rem] lg:text-[3.6rem] xl:text-[4.35rem] font-extrabold text-[#0F172A]">
                Abubakar
              </span>
            </span>{" "}
            <span className="block overflow-hidden relative pb-1.5">
              <span className="hero-mask-line inline-block text-[2.7rem] lg:text-[3.6rem] xl:text-[4.35rem] font-extrabold bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
                Zewar
              </span>
            </span>
          </h1>

          {/* Delicate Curved Royal Blue Brush Stroke Accent */}
          <svg
            className="hero-stagger-in w-32 lg:w-44 h-3 -mt-2 mb-4 text-[#2563EB]/70"
            viewBox="0 0 180 12"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 8C55 2 125 2 178 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          <p className="hero-stagger-in text-[#475569] text-sm lg:text-[1.02rem] leading-relaxed max-w-[385px] mb-7">
            Full-stack MERN, App &amp; AI developer (known as <strong className="font-semibold text-[#0F172A]">Malik Abubakkar</strong>), building modern web applications with clean code and great user experiences.
          </p>

          {/* Cobalt Blue & Outlined Pill Buttons */}
          <div className="hero-stagger-in flex flex-wrap items-center gap-3 mb-7">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, "#projects")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-all duration-300 shadow-[0_10px_26px_rgba(37,99,235,0.28)] hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, "#connect")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] text-sm font-semibold hover:border-[#2563EB] hover:text-[#1D4ED8] transition-all duration-300 cursor-pointer"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-stagger-in flex items-center gap-3 text-xs lg:text-[13px] text-[#64748B] font-medium">
            <span className="w-6 h-[1.5px] bg-[#2563EB]/65 rounded-full" />
            <span>Let&apos;s build something great together.</span>
          </div>
        </div>

        {/* CENTER COLUMN: Large Cutout Portrait with Soft Ice Circle on Pure White */}
        <div
          ref={portraitWrapRef}
          className="col-span-5 relative flex items-center justify-center h-full min-h-[480px] lg:min-h-[580px] pointer-events-none will-change-transform"
        >
          {/* Subtle Ice Halo Behind Portrait */}
          <div
            className="hero-stagger-in absolute w-[300px] h-[300px] lg:w-[430px] lg:h-[430px] xl:w-[480px] xl:h-[480px] rounded-full pointer-events-none z-0"
            style={{
              background: "radial-gradient(circle, rgba(219, 234, 254, 0.72) 0%, rgba(239, 246, 255, 0.35) 55%, rgba(255, 255, 255, 0) 75%)",
            }}
            aria-hidden="true"
          />

          {/* Subtle Floating Four-Point Cobalt Sparkle */}
          <FourPointStar className="hero-stagger-in absolute top-[18%] right-[14%] w-4.5 h-4.5 text-[#2563EB]/80 z-10 anim-float" />

          <img
            src="/images/hero-portrait-cutout.webp"
            srcSet="/images/hero-portrait-cutout-sm.webp 540w, /images/hero-portrait-cutout.webp 900w"
            sizes="(max-width: 767px) 270px, 565px"
            alt="Abubakar Zewar (Malik Abubakkar) — Software Engineer & AI Developer"
            width="900"
            height="900"
            className="hero-portrait-reveal relative z-20 w-full max-w-[390px] lg:max-w-[500px] xl:max-w-[565px] max-h-[74vh] lg:max-h-[82vh] h-auto object-contain object-bottom pointer-events-none select-none drop-shadow-[0_24px_45px_rgba(15,23,42,0.12)] translate-y-2"
            style={{
              maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        {/* RIGHT COLUMN: Boxless Clean "Turning Ideas Into Reality." — NO Box & NO List Items */}
        <div className="col-span-3 flex flex-col justify-center items-start text-left min-w-0 pl-2 lg:pl-4">
          <div className="hero-stagger-in">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>VISION &amp; CRAFT</span>
            </div>

            <h2 className="font-sans text-2xl lg:text-[2.1rem] xl:text-[2.35rem] font-extrabold leading-[1.12] tracking-tight text-[#0F172A] mb-3">
              Turning Ideas{" "}
              <span className="block text-[#2563EB]">Into Reality.</span>
            </h2>

            <p className="text-sm lg:text-[0.98rem] text-[#475569] leading-relaxed max-w-[290px]">
              Full-stack MERN architecture, hackathon-winning AI builds &amp; clean motion engineering.
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP & TABLET BOTTOM-RIGHT FLOATING SOCIAL HUB (Hero Scoped) */}
      <div className="hidden md:block absolute bottom-7 right-16 lg:bottom-9 lg:right-20 z-30 pointer-events-auto">
        <div className="relative w-13 h-13 flex items-center justify-center">
          {/* Subtle Connector Arc Ring when open */}
          <div
            className={`absolute -inset-16 rounded-full border border-dashed border-[#2563EB]/20 pointer-events-none transition-all duration-300 ${
              isSocialOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
            aria-hidden="true"
          />

          {/* Orbiting Circular Social Pills */}
          {SOCIAL_LINKS.map((item) => {
            const isExternal = item.href.startsWith("http");
            return (
              <a
                key={item.name}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "me noopener noreferrer" : undefined}
                aria-label={item.name}
                title={item.name}
                style={{
                  transform: isSocialOpen ? item.arcOffset : "translate(0px, 0px) scale(0.4)",
                  opacity: isSocialOpen ? 1 : 0,
                  pointerEvents: isSocialOpen ? "auto" : "none",
                }}
                className={`absolute w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E2E8F0] shadow-[0_8px_22px_rgba(15,23,42,0.1)] flex items-center justify-center transition-all duration-300 hover:scale-110 ${item.colorClass}`}
              >
                <item.icon className="w-4.5 h-4.5" />
              </a>
            );
          })}

          {/* Cobalt Share Hub Trigger */}
          <button
            type="button"
            onClick={() => setIsSocialOpen((prev) => !prev)}
            className="relative z-10 w-13 h-13 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_12px_28px_rgba(37,99,235,0.36)] flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
            aria-label={isSocialOpen ? "Hide social links" : "Show social links"}
            aria-expanded={isSocialOpen}
          >
            {isSocialOpen ? <Share2 className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE VIEWPORT (< 768px): PURE WHITE, LARGE PORTRAIT & CLEAN ROYAL BLUE HERO */}
      <div className="md:hidden relative z-20 flex-1 w-full flex flex-col items-center justify-center px-5 pt-2 pb-6 text-center">
        <span className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[11px] font-semibold text-[#1D4ED8] mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
          Available for Work
        </span>

        {/* Larger Portrait with Soft Ice Circle Glow */}
        <div className="relative flex items-center justify-center my-1 pointer-events-none">
          <div
            className="absolute w-[220px] h-[220px] rounded-full pointer-events-none z-0"
            style={{
              background: "radial-gradient(circle, rgba(219, 234, 254, 0.78) 0%, rgba(255, 255, 255, 0) 72%)",
            }}
            aria-hidden="true"
          />
          <img
            src="/images/hero-portrait-cutout.webp"
            srcSet="/images/hero-portrait-cutout-sm.webp 540w, /images/hero-portrait-cutout.webp 900w"
            sizes="(max-width: 767px) 270px, 565px"
            alt="Abubakar Zewar Portrait"
            width="900"
            height="900"
            className="hero-portrait-reveal relative z-20 w-[235px] sm:w-[270px] h-auto object-contain select-none drop-shadow-[0_18px_32px_rgba(15,23,42,0.12)]"
            style={{
              maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        <div className="mt-1 flex flex-col items-center max-w-[355px] w-full">
          <span className="hero-stagger-in font-sans font-medium text-base text-[#64748B] leading-none mb-1">
            Hi, I&apos;m
          </span>

          <h1 className="font-sans text-[2.2rem] sm:text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0F172A] overflow-hidden">
            <span className="hero-mask-line inline-block">
              Abubakar{" "}
              <span className="ml-1.5 bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
                Zewar
              </span>
            </span>
          </h1>

          <p className="hero-stagger-in text-[#475569] text-[13.5px] leading-relaxed mt-2.5 px-1">
            Full-stack MERN, App &amp; AI developer (<strong className="text-[#0F172A] font-semibold">Malik Abubakkar</strong>) building modern web applications.
          </p>

          <div className="hero-stagger-in flex items-center justify-center gap-2.5 mt-4 w-full">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, "#projects")}
              className="flex-1 max-w-[165px] py-3 px-4 rounded-full bg-[#2563EB] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.28)] text-center inline-flex items-center justify-center gap-1.5"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, "#connect")}
              className="flex-1 max-w-[155px] py-3 px-4 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A] text-xs font-semibold text-center cursor-pointer"
            >
              Contact Me
            </a>
          </div>

          {/* Mobile Social Circular Icons */}
          <div className="hero-stagger-in flex items-center justify-center gap-2 mt-4">
            {SOCIAL_LINKS.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "me noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className={`w-9 h-9 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs flex items-center justify-center transition-all ${item.colorClass}`}
                >
                  <item.icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
