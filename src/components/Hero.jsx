/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flagship Editorial Hero Section — Bold Enlarged Scale + GSAP Parallax + Zero Clipping
 * Desktop (>=768px): Centered 12-col composition inside max-w-7xl
 * Mobile (<768px): Prominent enlarged portrait halo + crisp editorial typography
 */

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './Logo';

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.7.75-1.7 1.7 0 .94.75 1.7 1.7 1.7.94 0 1.7-.76 1.7-1.7 0-.95-.76-1.7-1.7-1.7z" />
  </svg>
);

const GlobeIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const MailIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const DottedGrid = ({ className = 'w-24 h-16', patternId = 'dot-pattern' }) => (
  <svg className={className} viewBox="0 0 112 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <pattern id={patternId} x="0" y="0" width="16" height="15" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.7" fill="#D6A13D" fillOpacity="0.52" />
    </pattern>
    <rect width="112" height="68" fill={`url(#${patternId})`} />
  </svg>
);

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Clients', href: '#testimonials' },
  { label: 'Connect', href: '#connect' },
];

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/malikabubakkar523', icon: GithubIcon, waveClass: 'anim-wave-1' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/malikabubakkar', icon: LinkedinIcon, waveClass: 'anim-wave-2' },
  { name: 'Projects', href: '#projects', icon: GlobeIcon, waveClass: 'anim-wave-3' },
  { name: 'Email', href: 'mailto:malikabubakkar523@gmail.com', icon: MailIcon, waveClass: 'anim-wave-4' },
];

const ROTATING_ROLES = [
  { prefix: 'I build', role: 'AI & Web Systems' },
  { prefix: 'I am a', role: 'Software Engineer' },
  { prefix: 'I architect', role: 'Cloud Solutions' },
  { prefix: 'I am a', role: 'Freelance Developer' },
];

const GOLD_SPARKLES = [
  { top: '18%', left: '22%', size: 8, delay: '0s' },
  { top: '26%', right: '19%', size: 10, delay: '1.2s' },
  { bottom: '28%', left: '14%', size: 7, delay: '0.6s' },
  { bottom: '22%', right: '26%', size: 9, delay: '1.9s' },
  { top: '62%', left: '34%', size: 6, delay: '2.4s' },
];

export default function Hero({ isIntroReady, onOpenInquiry }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('AI & Web Systems');
  const [isDeleting, setIsDeleting] = useState(false);

  const heroRef = useRef(null);
  const watermarkRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const outerRingRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    const targetTitle = ROTATING_ROLES[roleIndex].role;
    let timer;

    if (!isDeleting) {
      if (currentText.length < targetTitle.length) {
        timer = setTimeout(() => {
          setCurrentText(targetTitle.slice(0, currentText.length + 1));
        }, 68);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2100);
      }
    } else if (currentText.length > 0) {
      timer = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1));
      }, 34);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
      }, 220);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Deterministic one-time entrance (never traps elements at opacity 0 across state transitions)
      gsap.fromTo(
        '.hero-stagger-in',
        { y: 20, opacity: 0.05 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.055,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.hero-portrait-reveal',
        { y: 26, opacity: 0.05, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.to('.hero-orbit-dashed', {
        rotation: 360,
        duration: 46,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.hero-orbit-reverse', {
        rotation: -360,
        duration: 62,
        repeat: -1,
        ease: 'none',
      });

      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -42,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      if (outerRingRef.current) {
        gsap.to(outerRingRef.current, {
          y: 26,
          rotation: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      if (auraRef.current) {
        gsap.to(auraRef.current, {
          scale: 1.15,
          opacity: 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    if (!targetId.startsWith('#')) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[100dvh] bg-[#FAF7F0] text-[#1A1C23] select-none overflow-hidden flex flex-col justify-between"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 50% 40%, #FFFDF8 0%, #FAF6EC 48%, #F1E5CF 85%, #EADBC2 100%)',
      }}
    >
      {/* LAYER 0: RICH WARM ARCHITECTURAL & AMBIENT BACKDROP */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0" aria-hidden="true">
        {/* Multi-layered subtle gold halos */}
        <div
          ref={auraRef}
          className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] lg:w-[820px] lg:h-[820px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 161, 61, 0.16) 0%, rgba(235, 220, 194, 0.28) 45%, transparent 72%)',
            filter: 'blur(36px)',
          }}
        />
        <div className="hidden lg:block absolute -top-[160px] -right-[110px] w-[660px] h-[660px] rounded-full border border-[#D6A13D]/18" />
        <div className="hidden lg:block absolute top-[22%] -right-[170px] w-[540px] h-[540px] rounded-full border border-[#D6A13D]/12" />
        <div className="hidden lg:block absolute -bottom-[150px] -left-[130px] w-[620px] h-[620px] rounded-full border border-[#D6A13D]/14" />

        {/* Subtle warm graph accent */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(168,121,56,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,121,56,0.06) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
            maskImage: 'radial-gradient(ellipse at 50% 45%, black 20%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 20%, transparent 78%)',
          }}
        />

        {/* Delicate floating gold stars */}
        {GOLD_SPARKLES.map((sp, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="#C99438"
            className="hidden md:block absolute opacity-35 anim-float-reverse"
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              bottom: sp.bottom,
              width: sp.size * 1.5,
              height: sp.size * 1.5,
              animationDelay: sp.delay,
            }}
          >
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
          </svg>
        ))}

        {/* Scrubbed Moving Typographic Watermark */}
        <div
          ref={watermarkRef}
          className="hidden md:flex absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] justify-center items-center opacity-[0.045] will-change-transform"
        >
          <span className="font-display font-black text-[clamp(5.2rem,11.5vw,10.5rem)] tracking-tight uppercase whitespace-nowrap text-[#1A1C23]">
            ABUBAKAR — AI &amp; CLOUD — SOFTWARE ENGINEER — ABUBAKAR
          </span>
        </div>

        {/* Dotted Grids */}
        <div className="hidden lg:block absolute left-8 xl:left-14 top-28 opacity-80">
          <DottedGrid className="w-28 h-20" patternId="dot-tl" />
        </div>
        <div className="hidden lg:block absolute right-10 xl:right-16 bottom-24 opacity-85">
          <DottedGrid className="w-28 h-20" patternId="dot-br" />
        </div>
        <div className="lg:hidden absolute right-4 top-22 opacity-60">
          <DottedGrid className="w-18 h-12" patternId="dot-mob" />
        </div>
      </div>

      {/* LAYER 1: ENLARGED EDITORIAL HEADER & PILL NAVBAR */}
      <header className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-6 lg:pt-7 flex items-center justify-between gap-3 pointer-events-auto shrink-0">
        {/* Monogram Brand Logo */}
        <a
          href="/"
          className="hero-stagger-in inline-flex items-center gap-3 group transition-transform duration-300 hover:scale-105 shrink-0"
          aria-label="Abubakar — Home"
        >
          <Logo
            monogramOnly
            bgStroke="#FAF7F0"
            colorM="#1A1C23"
            colorA="#D6A13D"
            className="w-14 sm:w-18 md:w-20 lg:w-24 h-auto drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Prominent Pill Navigation Bar (Desktop) */}
        <nav
          className="hero-stagger-in hidden lg:flex items-center gap-7 xl:gap-8 px-7 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#D6A13D]/30 shadow-[0_8px_24px_rgba(32,35,43,0.05)]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-[13px] font-mono font-bold uppercase tracking-[0.14em] text-[#4E515B] hover:text-[#1A1C23] transition-colors relative py-1 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-[#D6A13D] rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Tablet Compact Nav (md only) */}
        <nav
          className="hero-stagger-in hidden md:flex lg:hidden items-center gap-4 px-5 py-2 rounded-full bg-white/80 border border-[#D6A13D]/25"
          aria-label="Tablet Navigation"
        >
          {NAV_LINKS.slice(0, 4).map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-xs font-mono font-bold uppercase tracking-wider text-[#4E515B] hover:text-[#1A1C23]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Larger Social Pills + Let's Talk + Mobile Trigger */}
        <div className="hero-stagger-in flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {SOCIAL_LINKS.map((item) => {
              const isExternal = item.href.startsWith('http');
              const isHash = item.href.startsWith('#');
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={isHash ? (e) => handleSmoothScroll(e, item.href) : undefined}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={`${item.waveClass} w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#1A1C23]/15 bg-white/85 backdrop-blur-sm text-[#1A1C23] hover:text-[#FFFFFF] hover:border-[#D6A13D] hover:bg-[#1A1C23] hover:scale-110 hover:shadow-lg hover:shadow-[#D6A13D]/25 transition-all duration-300 flex items-center justify-center`}
                  aria-label={item.name}
                  title={item.name}
                >
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              );
            })}
          </div>

          {/* Enlarged Desktop/Tablet CTA */}
          <button
            onClick={() => {
              if (onOpenInquiry) {
                onOpenInquiry();
              } else {
                const el = document.getElementById('connect');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 lg:py-3 rounded-full bg-[#1A1C23] text-white hover:bg-[#D6A13D] hover:text-[#121214] text-xs lg:text-[13px] font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 group cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <span className="text-[#D6A13D] group-hover:text-[#121214] group-hover:translate-x-0.5 transition-all">→</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full border border-[#1A1C23]/18 bg-white/85 flex items-center justify-center text-[#1A1C23] hover:bg-white transition-colors shadow-xs"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-4.5 h-3.5 flex flex-col justify-between">
              <span className={`block h-[2px] w-full bg-[#1A1C23] transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
              <span className={`block h-[2px] w-full bg-[#1A1C23] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-[2px] w-full bg-[#1A1C23] transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[74px] z-50 bg-[#FAF7F0]/98 backdrop-blur-lg px-6 py-7 flex flex-col justify-between border-t border-[#D6A13D]/25 overflow-y-auto">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-xl font-serif font-bold text-[#1A1C23] hover:text-[#A87938] transition-colors py-2.5 border-b border-[#1A1C23]/10 flex items-center justify-between"
              >
                <span>
                  <span className="font-mono text-xs text-[#A87938] mr-3">0{idx + 1}</span>
                  {link.label}
                </span>
                <span className="text-base font-sans text-[#D6A13D]">→</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-5 border-t border-[#D6A13D]/20">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenInquiry) onOpenInquiry();
              }}
              className="w-full py-3.5 rounded-full bg-[#1A1C23] text-white text-sm font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#D6A13D] hover:text-[#121214] transition-colors cursor-pointer"
            >
              <span>Start a Project</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}

      {/* LAYER 2: DESKTOP & TABLET COMPOSITION (>= 768px) — ENLARGED 12-COL STAGE */}
      <div className="hidden md:grid relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid-cols-12 items-center gap-4 lg:gap-8 min-h-0 py-2">
        {/* LEFT COLUMN (Cols 1-4): Larger Intro & Strong Positioning */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left z-20 min-w-0">
          <div className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D6A13D]/40 backdrop-blur-sm font-medium text-[#1A1C23] shadow-xs mb-4 max-w-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs lg:text-[13px] font-semibold text-[#1A1C23] truncate">
              Open for Freelance &amp; AI Projects
            </span>
          </div>

          <span className="hero-stagger-in block font-serif italic text-xl lg:text-[1.65rem] text-[#3F424D] leading-none mb-2">
            Hi, I&apos;m
          </span>

          <h1 className="hero-stagger-in font-serif leading-[0.94] tracking-tight mb-3.5 w-full">
            <span className="block text-4xl lg:text-[3.35rem] xl:text-[4rem] font-bold text-[#1A1C23]">
              Malik
            </span>
            <span className="block text-4xl lg:text-[3.35rem] xl:text-[4rem] font-bold text-gold-shimmer">
              Abubakar
            </span>
          </h1>

          {/* Dynamic Typewriter Role */}
          <div className="hero-stagger-in text-base lg:text-xl xl:text-[1.4rem] font-bold tracking-tight mb-3 flex items-center min-h-[2rem] flex-wrap">
            <span className="text-[#1A1C23]">{ROTATING_ROLES[roleIndex].prefix}&nbsp;</span>
            <span className="text-[#A87938]">{currentText}</span>
            <span className="inline-block w-[2.5px] h-[0.95em] bg-[#D6A13D] ml-1 align-middle animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#4A4D58] text-sm lg:text-[0.98rem] leading-relaxed max-w-[360px] font-normal mb-6">
            BS Computer Science scholar (National University, PK) &amp; Saylor SWE ’26 building scalable{' '}
            <strong className="font-semibold text-[#1A1C23]">Web Apps, AI Systems &amp; Cloud Solutions</strong> with 3+ years engineering craft.
          </p>

          <div className="hero-stagger-in flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              className="inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 lg:py-3 rounded-full bg-[#1A1C23] text-white text-xs lg:text-[13px] font-mono font-bold uppercase tracking-wider hover:bg-[#D6A13D] hover:text-[#121214] transition-all duration-300 shadow-md hover:-translate-y-0.5"
            >
              <span>Explore Work</span>
              <span>↗</span>
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, '#connect')}
              className="inline-flex items-center gap-1.5 px-5 lg:px-6 py-2.5 lg:py-3 rounded-full border border-[#1A1C23]/25 bg-white/85 text-[#1A1C23] text-xs lg:text-[13px] font-mono font-bold uppercase tracking-wider hover:border-[#D6A13D] hover:bg-[#D6A13D]/12 hover:text-[#8E6122] transition-all duration-300 cursor-pointer"
            >
              <span>Connect With Me</span>
            </a>
          </div>
        </div>

        {/* CENTER COLUMN (Cols 5-8): Larger Portrait + Dual Concentric Orbital Halo */}
        <div
          ref={portraitWrapRef}
          className="col-span-4 relative flex items-center justify-center h-full min-h-[430px] lg:min-h-[540px] xl:min-h-[600px] pointer-events-none will-change-transform"
        >
          {/* Warm Radial Halo Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[290px] h-[290px] lg:w-[400px] lg:h-[400px] xl:w-[450px] xl:h-[450px] rounded-full pointer-events-none z-0"
            style={{
              background:
                'radial-gradient(circle, rgba(242, 224, 192, 0.96) 0%, rgba(250, 247, 240, 0.4) 62%, transparent 78%)',
              filter: 'blur(20px)',
            }}
          />

          {/* Outer Rotating Dashed Orbit */}
          <div
            ref={outerRingRef}
            className="hero-orbit-dashed absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[295px] h-[295px] lg:w-[410px] lg:h-[410px] xl:w-[465px] xl:h-[465px] rounded-full border-[1.5px] border-dashed border-[#D6A13D]/45 pointer-events-none z-10"
          />

          {/* Secondary Counter-Rotating Accent Arc */}
          <div
            className="hero-orbit-reverse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[275px] h-[275px] lg:w-[385px] lg:h-[385px] xl:w-[435px] xl:h-[435px] rounded-full border border-dotted border-[#A87938]/25 pointer-events-none z-10"
          />

          {/* Crisp Solid Gold Ring */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] lg:w-[365px] lg:h-[365px] xl:w-[415px] xl:h-[415px] rounded-full border-[1.5px] border-[#D6A13D]/65 pointer-events-none z-10"
            style={{
              boxShadow: 'inset 0 0 28px rgba(214, 161, 61, 0.12), 0 0 36px rgba(214, 161, 61, 0.14)',
            }}
          />

          {/* Enlarged Portrait Cutout */}
          <img
            src="/images/hero-portrait-cutout.png"
            alt="Malik Abubakar Portrait"
            className="hero-portrait-reveal relative z-20 w-full max-w-[325px] lg:max-w-[430px] xl:max-w-[485px] max-h-[63vh] lg:max-h-[70vh] h-auto object-contain object-bottom pointer-events-none select-none drop-shadow-[0_24px_48px_rgba(32,35,43,0.18)] translate-y-2"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
            loading="eager"
            decoding="async"
          />
        </div>

        {/* RIGHT COLUMN (Cols 9-12): Larger Editorial Statement & Credentials */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left pl-2 lg:pl-7 xl:pl-10 z-20 min-w-0">
          <span className="hero-stagger-in block w-14 lg:w-16 h-[2.5px] bg-[#D6A13D] mb-4 rounded-full" aria-hidden="true" />

          <h2 className="hero-stagger-in font-serif text-3xl lg:text-[2.6rem] xl:text-[3.05rem] font-bold leading-[1.06] tracking-tight text-[#1A1C23]">
            Turning Ideas
            <span className="block text-[#A87938]">
              Into Reality
            </span>
          </h2>

          <p className="hero-stagger-in mt-3.5 text-sm lg:text-base font-semibold tracking-wide text-[#4A4D58]">
            Architect. Automate. Scale.
          </p>

          <svg className="hero-stagger-in w-28 lg:w-34 h-4 text-[#D6A13D]/80 mt-2.5" viewBox="0 0 120 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M2 12C35 4 75 14 118 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>

          {/* Engineering Credential Pills */}
          <div className="hero-stagger-in mt-5 flex flex-wrap gap-2">
            <span className="px-3 py-1.5 rounded-full bg-white/85 border border-[#D6A13D]/35 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A1C23] shadow-2xs">
              3+ Yrs Web &amp; AI
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white/85 border border-[#D6A13D]/35 font-mono text-[11px] font-bold uppercase tracking-wider text-[#A87938] shadow-2xs">
              2+ Yrs Freelance
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#1A1C23]/92 border border-[#1A1C23] font-mono text-[11px] font-bold uppercase tracking-wider text-[#FAF7F0] shadow-2xs">
              Cloud Computing
            </span>
          </div>
        </div>
      </div>

      {/* LAYER 3: MOBILE HERO VIEWPORT (< 768px) — ENLARGED, ZERO CLIPPING */}
      <div className="md:hidden relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-3 text-center">
        <div className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D6A13D]/40 backdrop-blur-sm text-xs font-semibold text-[#1A1C23] shadow-xs mb-3">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available • Web, AI &amp; Cloud</span>
        </div>

        {/* Centerpiece Enlarged Portrait inside Golden Halo */}
        <div className="relative w-full max-w-[350px] flex items-center justify-center my-1">
          <span className="hidden xs:inline-block font-mono text-[9.5px] font-semibold tracking-[0.22em] text-[#A87938] uppercase -rotate-90 shrink-0 mr-1 opacity-85">
            AI // CLOUD
          </span>

          <div className="relative flex items-center justify-center w-[215px] h-[215px] sm:w-[245px] sm:h-[245px] pointer-events-none">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(242, 224, 192, 0.96) 0%, rgba(250, 247, 240, 0.35) 64%, transparent 78%)',
                filter: 'blur(12px)',
              }}
            />
            <div className="hero-orbit-dashed absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#D6A13D]/45" />
            <div className="absolute inset-2.5 rounded-full border-[1.5px] border-[#D6A13D]/65 shadow-[inset_0_0_18px_rgba(214,161,61,0.14)]" />

            <img
              src="/images/hero-portrait-cutout.png"
              alt="Malik Abubakar Portrait"
              className="hero-portrait-reveal relative z-20 w-[205px] sm:w-[235px] h-auto object-contain select-none drop-shadow-[0_16px_28px_rgba(32,35,43,0.2)] translate-y-2"
              style={{
                maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              }}
              loading="eager"
              decoding="async"
            />
          </div>

          <span className="hidden xs:inline-block font-mono text-[9.5px] font-semibold tracking-[0.22em] text-[#A87938] uppercase rotate-90 shrink-0 ml-1 opacity-85">
            SWE ’26
          </span>
        </div>

        {/* Enlarged Mobile Editorial Typography */}
        <div className="mt-3 flex flex-col items-center max-w-[345px]">
          <span className="hero-stagger-in font-serif italic text-lg text-[#3F424D] leading-none mb-1.5">
            Hi, I&apos;m
          </span>

          <h1 className="hero-stagger-in font-serif text-[2.35rem] sm:text-5xl font-bold leading-[0.96] tracking-tight text-[#1A1C23]">
            Malik <span className="text-gold-shimmer">Abubakar</span>
          </h1>

          <div className="hero-stagger-in mt-2.5 px-3.5 py-1.5 rounded-full bg-white/88 border border-[#D6A13D]/35 text-xs sm:text-sm font-bold tracking-tight flex items-center justify-center min-h-[1.9rem] shadow-2xs">
            <span className="text-[#1A1C23]">{ROTATING_ROLES[roleIndex].prefix}&nbsp;</span>
            <span className="text-[#A87938]">{currentText}</span>
            <span className="inline-block w-[2px] h-[0.9em] bg-[#D6A13D] ml-1 align-middle animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#4A4D58] text-[13px] leading-relaxed mt-2.5 px-1">
            BS Computer Science (National University, PK) • Saylor SWE ’26 • 3+ yrs Web &amp; AI • Cloud &amp; Freelance Engineer.
          </p>

          <div className="hero-stagger-in flex items-center justify-center gap-3 mt-4">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              className="px-5 py-2.5 rounded-full bg-[#1A1C23] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md"
            >
              Explore Work ↗
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, '#connect')}
              className="px-5 py-2.5 rounded-full border border-[#1A1C23]/25 bg-white/90 text-[#1A1C23] text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              Connect
            </a>
          </div>
        </div>
      </div>

      {/* LAYER 4: BOTTOM SCROLL CUE & WARM CHAMPAGNE DUNES */}
      <div className="relative w-full flex flex-col items-center pointer-events-none z-20 shrink-0">
        <div className="flex flex-col items-center mb-1 pointer-events-auto">
          <span className="h-3 sm:h-4 w-[1px] bg-[#D6A13D]/60" aria-hidden="true" />
          <a
            href="#statement"
            onClick={(e) => handleSmoothScroll(e, '#statement')}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D6A13D]/65 bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1A1C23] hover:bg-[#1A1C23] hover:text-white hover:border-[#1A1C23] transition-all duration-300 shadow-sm cursor-pointer animate-bounce"
            aria-label="Scroll down to Statement"
          >
            <span className="text-xs leading-none">⌄</span>
          </a>
          <span className="h-2 sm:h-3 w-[1px] bg-[#D6A13D]/60" aria-hidden="true" />
        </div>

        <div className="w-full h-[38px] sm:h-[54px] lg:h-[68px] overflow-hidden pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120 C 320 60, 680 160, 1100 80 C 1260 50, 1380 90, 1440 110 L 1440 180 L 0 180 Z" fill="#F2E9DA" fillOpacity="0.85" />
            <path d="M0 140 C 260 90, 580 170, 940 110 C 1180 70, 1340 130, 1440 135 L 1440 180 L 0 180 Z" fill="#EADCC6" fillOpacity="0.8" />
            <path d="M0 165 C 380 130, 820 180, 1220 145 C 1340 135, 1400 155, 1440 160 L 1440 180 L 0 180 Z" fill="#FAF8F5" fillOpacity="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
