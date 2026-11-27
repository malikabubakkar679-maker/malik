/**
 * Classic Notion Editorial Hero Section
 * - Crisp Pure White (#FFFFFF) + Notion Warm Paper (#F7F6F3) accents
 * - Interactive mouse-reactive neural wave canvas
 * - GSAP clip-mask text reveals + smooth scroll parallax
 * - Notion Workspace Index callout card & mobile-first stacking
 */

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight, FileText, Sparkles, Terminal } from "lucide-react";
import Logo from "./Logo";

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.7.75-1.7 1.7 0 .94.75 1.7 1.7 1.7.94 0 1.7-.76 1.7-1.7 0-.95-.76-1.7-1.7-1.7z" />
  </svg>
);

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const WhatsappIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const MailIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certifications" },
  { label: "Connect", href: "#connect" },
];

const WORKSPACE_INDEX = [
  { num: "01", label: "Featured Projects", meta: "Horizontal Scroll", href: "#projects" },
  { num: "02", label: "Services & Sliders", meta: "6 Capabilities", href: "#services" },
  { num: "03", label: "Experience Read", meta: "GSAP Timeline", href: "#experience" },
  { num: "04", label: "Certs & Hackathons", meta: "1st Place Wins", href: "#certifications" },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/malikabubakkar523-eng", icon: GithubIcon, showOnMobile: true },
  { name: "LinkedIn", href: "https://linkedin.com/in/malikabubakkar", icon: LinkedinIcon, showOnMobile: true },
  { name: "Instagram", href: "https://instagram.com/malikabubakkar768", icon: InstagramIcon, showOnMobile: true },
  { name: "Facebook", href: "https://facebook.com/malikabbakkar", icon: FacebookIcon, showOnMobile: false },
  { name: "WhatsApp", href: "https://wa.me/923258740212", icon: WhatsappIcon, showOnMobile: true },
  { name: "Email", href: "mailto:malikabubakkar523@gmail.com", icon: MailIcon, showOnMobile: false },
];

const ROTATING_ROLES = [
  { prefix: "I am a", role: "Software Engineer" },
  { prefix: "I build", role: "AI & MERN Systems" },
  { prefix: "I deploy", role: "AWS Cloud Apps" },
  { prefix: "I craft", role: "Classic Notion UI" },
];

export default function Hero({ onOpenInquiry }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("Software Engineer");
  const [isDeleting, setIsDeleting] = useState(false);

  const heroRef = useRef(null);
  const waveCanvasRef = useRef(null);
  const portraitWrapRef = useRef(null);

  // Smooth Typewriter Effect
  useEffect(() => {
    const targetTitle = ROTATING_ROLES[roleIndex].role;
    let timer;

    if (!isDeleting) {
      if (currentText.length < targetTitle.length) {
        timer = setTimeout(() => {
          setCurrentText(targetTitle.slice(0, currentText.length + 1));
        }, 65);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else if (currentText.length > 0) {
      timer = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1));
      }, 32);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
      }, 220);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Subtle Mouse-Reactive Neural Wave Background on Crisp White Canvas
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId;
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

    window.addEventListener("resize", handleResize);
    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave);

    const waveConfigs = [
      { baseY: 0.36, amp: 20, freq: 0.0031, speed: 0.014, color: "rgba(176, 125, 50, 0.14)", width: 1.2 },
      { baseY: 0.45, amp: 26, freq: 0.0024, speed: 0.011, color: "rgba(176, 125, 50, 0.2)", width: 1.35 },
      { baseY: 0.54, amp: 18, freq: 0.0038, speed: 0.016, color: "rgba(25, 25, 25, 0.06)", width: 1.0 },
      { baseY: 0.63, amp: 24, freq: 0.0028, speed: 0.012, color: "rgba(176, 125, 50, 0.13)", width: 1.15 },
    ];

    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (!prefersReduced) phase += 1;

      mouse.x += (mouse.targetX - mouse.x) * 0.07;
      mouse.y += (mouse.targetY - mouse.y) * 0.07;

      const influenceRadius = Math.min(260, w * 0.35);

      waveConfigs.forEach((wc, wi) => {
        ctx.beginPath();
        ctx.lineWidth = wc.width;
        ctx.strokeStyle = wc.color;

        const basePy = h * wc.baseY;
        const stepX = w < 640 ? 18 : 14;

        for (let x = 0; x <= w; x += stepX) {
          const sine1 = Math.sin(x * wc.freq + phase * wc.speed + wi * 1.1) * wc.amp;
          const sine2 = Math.cos(x * wc.freq * 0.65 - phase * wc.speed * 0.8 + wi) * (wc.amp * 0.4);

          const dx = x - mouse.x;
          const dy = basePy - mouse.y;
          const dist = Math.hypot(dx, dy);
          let cursorPull = 0;
          if (dist < influenceRadius) {
            const norm = 1 - dist / influenceRadius;
            const sign = mouse.y > basePy ? -1 : 1;
            cursorPull = sign * Math.pow(norm, 2) * (mouse.active ? 38 : 14);
          }

          const y = basePy + sine1 + sine2 + cursorPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        if (wi === 1 || wi === 2) {
          const nodeX = ((phase * (wi === 1 ? 1.6 : 1.1) + wi * 320) % (w + 80)) - 40;
          const nDist = Math.hypot(nodeX - mouse.x, basePy - mouse.y);
          const nPull =
            nDist < influenceRadius
              ? Math.pow(1 - nDist / influenceRadius, 2) * (mouse.y > basePy ? -34 : 34)
              : 0;
          const nodeY =
            basePy +
            Math.sin(nodeX * wc.freq + phase * wc.speed + wi * 1.1) * wc.amp +
            Math.cos(nodeX * wc.freq * 0.65 - phase * wc.speed * 0.8 + wi) * (wc.amp * 0.4) +
            nPull;

          ctx.fillStyle = "rgba(176, 125, 50, 0.45)";
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // GSAP Entrance Choreography (Safe clearProps so nothing sticks invisible)
  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-mask-line",
        { yPercent: 100, opacity: 0.1 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          delay: 0.12,
          ease: "power4.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".hero-stagger-in",
        { y: 18, opacity: 0.08 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.055,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        ".hero-portrait-reveal",
        { y: 26, opacity: 0.08, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -26,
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
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[100dvh] bg-[#FFFFFF] text-[#191919] select-none overflow-hidden flex flex-col justify-between notion-dot-grid"
    >
      {/* Subtle Interactive AI Wave Canvas */}
      <canvas
        ref={waveCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Soft Pure Notion Glow behind center portrait */}
      <div
        className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] lg:w-[520px] lg:h-[520px] rounded-full pointer-events-none z-0 opacity-70"
        style={{
          background: "radial-gradient(circle, rgba(247, 246, 243, 0.95) 0%, transparent 72%)",
          filter: "blur(24px)",
        }}
        aria-hidden="true"
      />

      {/* TOP WORKSPACE HEADER (Classic Notion Nav Bar) */}
      <header className="relative z-40 w-full border-b border-[#E7E5E0]/80 bg-[#FFFFFF]/90 backdrop-blur-md shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-3">
          {/* Brand Monogram + Notion Breadcrumb */}
          <div className="hero-stagger-in flex items-center gap-3 shrink-0">
            <a
              href="/"
              className="inline-flex items-center group transition-transform duration-300 hover:scale-105"
              aria-label="Abubakar Zewar — Home"
            >
              <Logo
                monogramOnly
                bgStroke="#FFFFFF"
                colorM="#191919"
                colorA="#B07D32"
                className="w-12 sm:w-15 md:w-16 h-auto transition-transform duration-300"
              />
            </a>
            <div className="hidden xl:flex items-center gap-2 pl-3 border-l border-[#E7E5E0] font-mono text-xs text-[#5C5A55]">
              <FileText className="w-3.5 h-3.5 text-[#B07D32]" />
              <span className="font-semibold text-[#191919]">abubakar-zewar</span>
              <span className="text-[#8C8982]">/</span>
              <span>portfolio</span>
            </div>
          </div>

          {/* Center Pill Navigation (Desktop) */}
          <nav
            className="hero-stagger-in hidden lg:flex items-center gap-4 xl:gap-6 px-4 xl:px-6 py-2 rounded-full bg-[#F7F6F3] border border-[#E7E5E0]"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-[11px] xl:text-xs font-mono font-semibold uppercase tracking-[0.1em] xl:tracking-[0.12em] text-[#5C5A55] hover:text-[#191919] transition-colors relative py-1 group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#B07D32] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Tablet Compact Nav */}
          <nav
            className="hero-stagger-in hidden md:flex lg:hidden items-center gap-4 px-4 py-1.5 rounded-full bg-[#F7F6F3] border border-[#E7E5E0]"
            aria-label="Tablet Navigation"
          >
            {NAV_LINKS.slice(0, 4).map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5C5A55] hover:text-[#191919]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Socials & Let's Talk */}
          <div className="hero-stagger-in flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center gap-1 sm:gap-1.5">
              {SOCIAL_LINKS.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "me noopener noreferrer" : undefined}
                    className={`${
                      item.showOnMobile ? "flex" : "hidden lg:flex"
                    } w-8 h-8 lg:w-9 lg:h-9 xl:w-9.5 xl:h-9.5 rounded-xl border border-[#E7E5E0] bg-white text-[#191919] hover:text-white hover:border-[#191919] hover:bg-[#191919] hover:-translate-y-0.5 transition-all duration-300 items-center justify-center shadow-2xs`}
                    aria-label={item.name}
                    title={item.name}
                  >
                    <item.icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <button
              onClick={() => {
                if (onOpenInquiry) onOpenInquiry();
                else document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 xl:px-4.5 py-2.5 rounded-xl bg-[#191919] text-white hover:bg-[#B07D32] text-[11px] xl:text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-xs hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-9.5 h-9.5 rounded-xl border border-[#E7E5E0] bg-[#F7F6F3] flex items-center justify-center text-[#191919]"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-4 h-3.5 flex flex-col justify-between">
                <span
                  className={`block h-[2px] w-full bg-[#191919] transition-transform duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-[#191919] transition-opacity duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-[#191919] transition-transform duration-300 ${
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
        <div className="md:hidden fixed inset-0 top-[68px] z-50 bg-[#FFFFFF]/98 backdrop-blur-lg px-6 py-7 flex flex-col justify-between border-t border-[#E7E5E0] overflow-y-auto">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#8C8982] block mb-4">
              WORKSPACE PAGES
            </span>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-xl font-serif font-bold text-[#191919] hover:text-[#B07D32] transition-colors py-3 px-3 rounded-xl hover:bg-[#F7F6F3] border border-transparent hover:border-[#E7E5E0] flex items-center justify-between"
                >
                  <span>
                    <span className="font-mono text-xs text-[#B07D32] mr-3">0{idx + 1}</span>
                    {link.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#B07D32]" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#E7E5E0] space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SOCIAL_LINKS.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "me noopener noreferrer" : undefined}
                    className="w-10 h-10 rounded-xl border border-[#E7E5E0] bg-[#F7F6F3] text-[#191919] hover:bg-[#191919] hover:text-white transition-colors flex items-center justify-center"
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
              className="w-full py-3.5 rounded-xl bg-[#191919] text-white text-sm font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              Start a Project →
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP & TABLET STAGE (>= 768px) */}
      <div className="hidden md:grid relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid-cols-12 items-center gap-6 lg:gap-8 min-h-0 py-6">
        {/* LEFT COLUMN: Editorial Identity & Actions */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left min-w-0">
          <span className="hero-stagger-in inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-mono font-semibold text-[#047857] mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for AI, MERN &amp; Cloud
          </span>

          <span className="hero-stagger-in block font-serif italic text-xl lg:text-2xl text-[#5C5A55] leading-none mb-2">
            Hi, I&apos;m
          </span>

          <h1 className="font-serif leading-[0.94] tracking-tight mb-4 w-full">
            <span className="block overflow-hidden">
              <span className="hero-mask-line block text-4xl lg:text-[3.5rem] xl:text-[4.2rem] font-bold text-[#191919]">
                Abubakar
              </span>
            </span>{" "}
            <span className="block overflow-hidden">
              <span className="hero-mask-line block text-4xl lg:text-[3.5rem] xl:text-[4.2rem] font-bold text-[#B07D32]">
                Zewar
              </span>
            </span>
          </h1>

          {/* Notion Property Style Typewriter Badge */}
          <div className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F6F3] border border-[#E7E5E0] text-sm lg:text-base xl:text-lg font-bold tracking-tight mb-4 flex-wrap max-w-full">
            <Terminal className="w-4 h-4 text-[#B07D32] shrink-0" />
            <span className="text-[#191919]">{ROTATING_ROLES[roleIndex].prefix}</span>
            <span className="text-[#B07D32]">{currentText}</span>
            <span className="inline-block w-[2px] h-[1em] bg-[#B07D32] animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#5C5A55] text-sm lg:text-[0.98rem] leading-relaxed max-w-[375px] mb-6">
            Known online as <strong className="text-[#191919] font-semibold">Malik Abubakkar</strong> — BS CS (Islamabad) &amp; Saylor SWE (86.3%) building freelance web, mobile app, MERN &amp; AI software.
          </p>

          <div className="hero-stagger-in flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, "#projects")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#191919] text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#B07D32] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, "#connect")}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#E7E5E0] bg-[#F7F6F3] text-[#191919] text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:border-[#B07D32] transition-all duration-300 cursor-pointer"
            >
              <span>Connect</span>
            </a>
          </div>
        </div>

        {/* CENTER COLUMN: Clean Cutout Portrait on Soft Notion Light Pedestal */}
        <div
          ref={portraitWrapRef}
          className="col-span-4 relative flex items-center justify-center h-full min-h-[430px] lg:min-h-[520px] pointer-events-none will-change-transform"
        >
          <img
            src="/images/hero-portrait-cutout.png"
            alt="Abubakar Zewar Portrait"
            className="hero-portrait-reveal relative z-20 w-full max-w-[325px] lg:max-w-[425px] xl:max-w-[470px] max-h-[64vh] lg:max-h-[70vh] h-auto object-contain object-bottom pointer-events-none select-none drop-shadow-[0_24px_45px_rgba(25,25,25,0.12)] translate-y-2"
            style={{
              maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
            loading="eager"
            decoding="async"
          />
        </div>

        {/* RIGHT COLUMN: Classic Notion Workspace Callout & Jump Index */}
        <div className="col-span-4 flex flex-col justify-center min-w-0">
          <div className="hero-stagger-in rounded-2xl bg-[#F7F6F3]/95 border border-[#E7E5E0] p-5 lg:p-6 shadow-[0_12px_36px_rgba(25,25,25,0.04)] backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E7E5E0]">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B07D32]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NOTION WORKSPACE</span>
              </span>
              <span className="font-mono text-[10px] text-[#8C8982]">3+ YRS EXP</span>
            </div>

            <h2 className="font-serif text-2xl lg:text-3xl font-bold leading-[1.12] tracking-tight text-[#191919] mb-2.5">
              Turning Ideas{" "}
              <span className="italic text-[#B07D32] block">Into Reality.</span>
            </h2>

            <p className="text-xs lg:text-sm text-[#5C5A55] leading-relaxed mb-4">
              Full-stack MERN architecture, hackathon-winning AI builds &amp; clean motion engineering.
            </p>

            {/* Quick Notion Page Links */}
            <div className="space-y-1.5">
              {WORKSPACE_INDEX.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className="group flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/85 hover:bg-white border border-[#E7E5E0] hover:border-[#B07D32]/60 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[10px] font-bold text-[#B07D32]">
                      {item.num}
                    </span>
                    <span className="text-xs font-semibold text-[#191919] truncate">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="hidden xl:inline font-mono text-[9.5px] text-[#8C8982]">
                      {item.meta}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8C8982] group-hover:text-[#B07D32] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE VIEWPORT (< 768px): CRISP, ANIMATED, ZERO OVERFLOW */}
      <div className="md:hidden relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-4 text-center">
        <span className="hero-stagger-in inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-mono font-semibold text-[#047857] mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Open for AI, MERN &amp; Cloud
        </span>

        <div className="relative flex items-center justify-center my-1 pointer-events-none">
          <img
            src="/images/hero-portrait-cutout.png"
            alt="Abubakar Zewar Portrait"
            className="hero-portrait-reveal relative z-20 w-[195px] sm:w-[225px] h-auto object-contain select-none drop-shadow-[0_16px_28px_rgba(25,25,25,0.12)]"
            style={{
              maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="mt-2 flex flex-col items-center max-w-[350px] w-full">
          <span className="hero-stagger-in font-serif italic text-lg text-[#5C5A55] leading-none mb-1">
            Hi, I&apos;m
          </span>

          <h1 className="font-serif text-[2.2rem] sm:text-5xl font-bold leading-[0.98] tracking-tight text-[#191919] overflow-hidden">
            <span className="hero-mask-line inline-block">
              Abubakar <span className="text-[#B07D32]">Zewar</span>
            </span>
          </h1>

          <div className="hero-stagger-in mt-2.5 px-3.5 py-1.5 rounded-xl bg-[#F7F6F3] border border-[#E7E5E0] text-xs sm:text-sm font-bold tracking-tight flex items-center justify-center gap-1.5 min-h-[2rem]">
            <Terminal className="w-3.5 h-3.5 text-[#B07D32] shrink-0" />
            <span className="text-[#191919]">{ROTATING_ROLES[roleIndex].prefix}</span>
            <span className="text-[#B07D32]">{currentText}</span>
            <span className="inline-block w-[1.5px] h-[0.9em] bg-[#B07D32] animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#5C5A55] text-[13px] leading-relaxed mt-2.5 px-1">
            Known as <strong className="text-[#191919] font-semibold">Malik Abubakkar</strong> • Freelance Web, App, MERN &amp; AI Engineer.
          </p>

          <div className="hero-stagger-in flex items-center justify-center gap-2.5 mt-4 w-full">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, "#projects")}
              className="flex-1 max-w-[160px] py-2.5 px-4 rounded-xl bg-[#191919] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-xs text-center"
            >
              Work ↗
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, "#connect")}
              className="flex-1 max-w-[160px] py-2.5 px-4 rounded-xl border border-[#E7E5E0] bg-[#F7F6F3] text-[#191919] text-xs font-mono font-bold uppercase tracking-wider text-center cursor-pointer"
            >
              Connect
            </a>
          </div>
        </div>
      </div>

      {/* SUBTLE SCROLL INDICATOR */}
      <div className="relative w-full flex flex-col items-center pointer-events-none z-20 shrink-0 pb-4">
        <a
          href="#statement"
          onClick={(e) => handleSmoothScroll(e, "#statement")}
          className="pointer-events-auto w-8 h-8 rounded-full border border-[#E7E5E0] bg-[#F7F6F3] flex items-center justify-center text-[#191919] hover:bg-[#191919] hover:text-white transition-all duration-300 shadow-2xs cursor-pointer animate-bounce"
          aria-label="Scroll down"
        >
          <span className="text-xs leading-none">⌄</span>
        </a>
      </div>
    </section>
  );
}
