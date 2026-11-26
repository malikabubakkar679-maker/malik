/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Clean Classic Editorial Hero Section
 * - Uncluttered typography & clean portrait (no rings/border circles)
 * - Interactive mouse-reactive AI Neural Wave Canvas background
 * - Unified Warm Ivory + Champagne Bronze theme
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

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#certifications' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Connect', href: '#connect' },
];

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/malikabubakkar523', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/malikabubakkar', icon: LinkedinIcon },
  { name: 'Projects', href: '#projects', icon: GlobeIcon },
  { name: 'Email', href: 'mailto:malikabubakkar523@gmail.com', icon: MailIcon },
];

const ROTATING_ROLES = [
  { prefix: 'I build', role: 'AI & Web Systems' },
  { prefix: 'I am a', role: 'Software Engineer' },
  { prefix: 'I craft', role: 'MERN & Cloud Apps' },
  { prefix: 'I am a', role: 'Problem Solver' },
];

export default function Hero({ onOpenInquiry }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('AI & Web Systems');
  const [isDeleting, setIsDeleting] = useState(false);

  const heroRef = useRef(null);
  const waveCanvasRef = useRef(null);
  const portraitWrapRef = useRef(null);

  // Clean typewriter effect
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

  // Interactive Mouse-Reactive AI Neural Wave Canvas
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    const section = heroRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    window.addEventListener('resize', handleResize);
    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    section.addEventListener('touchmove', handleTouchMove, { passive: true });
    section.addEventListener('mouseleave', handleMouseLeave);

    const waveConfigs = [
      { baseY: 0.42, amp: 24, freq: 0.0032, speed: 0.015, color: 'rgba(168, 121, 56, 0.22)', width: 1.4 },
      { baseY: 0.48, amp: 32, freq: 0.0026, speed: 0.011, color: 'rgba(214, 161, 61, 0.26)', width: 1.6 },
      { baseY: 0.54, amp: 22, freq: 0.0040, speed: 0.018, color: 'rgba(22, 24, 29, 0.09)', width: 1.1 },
      { baseY: 0.60, amp: 28, freq: 0.0029, speed: 0.013, color: 'rgba(182, 134, 59, 0.18)', width: 1.3 },
      { baseY: 0.68, amp: 18, freq: 0.0045, speed: 0.016, color: 'rgba(168, 121, 56, 0.14)', width: 1.0 },
    ];

    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (!prefersReduced) phase += 1;

      mouse.x += (mouse.targetX - mouse.x) * 0.07;
      mouse.y += (mouse.targetY - mouse.y) * 0.07;

      const influenceRadius = Math.min(280, w * 0.35);

      waveConfigs.forEach((wc, wi) => {
        ctx.beginPath();
        ctx.lineWidth = wc.width;
        ctx.strokeStyle = wc.color;

        const basePy = h * wc.baseY;
        const stepX = w < 640 ? 18 : 14;

        for (let x = 0; x <= w; x += stepX) {
          const sine1 = Math.sin(x * wc.freq + phase * wc.speed + wi * 1.1) * wc.amp;
          const sine2 = Math.cos(x * wc.freq * 0.65 - phase * wc.speed * 0.8 + wi) * (wc.amp * 0.45);

          // Mouse-reactive vertical displacement & gentle wave ripple
          const dx = x - mouse.x;
          const dy = basePy - mouse.y;
          const dist = Math.hypot(dx, dy);
          let cursorPull = 0;
          if (dist < influenceRadius) {
            const norm = 1 - dist / influenceRadius;
            const sign = mouse.y > basePy ? -1 : 1;
            cursorPull = sign * Math.pow(norm, 2) * (mouse.active ? 44 : 18);
          }

          const y = basePy + sine1 + sine2 + cursorPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Subtle glowing node riding along the hero wave
        if (wi === 1 || wi === 3) {
          const nodeX = ((phase * (wi === 1 ? 1.8 : 1.3) + wi * 320) % (w + 80)) - 40;
          const nDist = Math.hypot(nodeX - mouse.x, basePy - mouse.y);
          const nPull = nDist < influenceRadius ? Math.pow(1 - nDist / influenceRadius, 2) * (mouse.y > basePy ? -40 : 40) : 0;
          const nodeY =
            basePy +
            Math.sin(nodeX * wc.freq + phase * wc.speed + wi * 1.1) * wc.amp +
            Math.cos(nodeX * wc.freq * 0.65 - phase * wc.speed * 0.8 + wi) * (wc.amp * 0.45) +
            nPull;

          ctx.fillStyle = 'rgba(168, 121, 56, 0.55)';
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('touchmove', handleTouchMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // Crisp Entrance & Subtle Parallax
  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger-in',
        { y: 18, opacity: 0.08 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.06,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.hero-portrait-reveal',
        { y: 24, opacity: 0.08, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          y: -28,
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
      className="relative w-full min-h-[100dvh] bg-[#FAF8F5] text-[#16181D] select-none overflow-hidden flex flex-col justify-between"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 50% 35%, #FFFDF9 0%, #FAF7F0 55%, #F2EAE0 100%)',
      }}
    >
      {/* LAYER 0: INTERACTIVE MOUSE-REACTIVE AI WAVE BACKGROUND */}
      <canvas
        ref={waveCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Soft Warm Radial Spotlight Behind Portrait (NO circles/rings!) */}
      <div
        className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] lg:w-[560px] lg:h-[560px] rounded-full pointer-events-none z-0 opacity-75"
        style={{
          background: 'radial-gradient(circle, rgba(236, 222, 198, 0.55) 0%, transparent 68%)',
          filter: 'blur(32px)',
        }}
        aria-hidden="true"
      />

      {/* LAYER 1: CLEAN HEADER */}
      <header className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 pt-5 sm:pt-7 flex items-center justify-between gap-3 pointer-events-auto shrink-0">
        <a
          href="/"
          className="hero-stagger-in inline-flex items-center group transition-transform duration-300 hover:scale-105 shrink-0"
          aria-label="Abubakar — Home"
        >
          <Logo
            monogramOnly
            bgStroke="#FAF8F5"
            colorM="#16181D"
            colorA="#B6863B"
            className="w-13 sm:w-16 md:w-18 lg:w-20 h-auto drop-shadow-2xs transition-transform duration-300"
          />
        </a>

        {/* Clean Pill Navbar */}
        <nav
          className="hero-stagger-in hidden lg:flex items-center gap-7 px-7 py-2.5 rounded-full bg-white/85 backdrop-blur-md border border-[#E5DAC6] shadow-[0_6px_22px_rgba(22,24,29,0.04)]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#525560] hover:text-[#16181D] transition-colors relative py-1 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#A87938] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Tablet Compact Nav */}
        <nav
          className="hero-stagger-in hidden md:flex lg:hidden items-center gap-4 px-5 py-2 rounded-full bg-white/85 border border-[#E5DAC6]"
          aria-label="Tablet Navigation"
        >
          {NAV_LINKS.slice(0, 4).map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-xs font-mono font-bold uppercase tracking-wider text-[#525560] hover:text-[#16181D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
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
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E5DAC6] bg-white/90 text-[#16181D] hover:text-white hover:border-[#16181D] hover:bg-[#16181D] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center shadow-2xs"
                  aria-label={item.name}
                  title={item.name}
                >
                  <item.icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </a>
              );
            })}
          </div>

          <button
            onClick={() => {
              if (onOpenInquiry) onOpenInquiry();
              else document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16181D] text-white hover:bg-[#A87938] text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-sm hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <span>→</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-9.5 h-9.5 rounded-full border border-[#E5DAC6] bg-white/90 flex items-center justify-center text-[#16181D] shadow-2xs"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-4 h-3.5 flex flex-col justify-between">
              <span className={`block h-[2px] w-full bg-[#16181D] transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
              <span className={`block h-[2px] w-full bg-[#16181D] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-[2px] w-full bg-[#16181D] transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[74px] z-50 bg-[#FAF8F5]/98 backdrop-blur-lg px-6 py-7 flex flex-col justify-between border-t border-[#E5DAC6] overflow-y-auto">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-xl font-serif font-bold text-[#16181D] hover:text-[#A87938] transition-colors py-2.5 border-b border-[#E5DAC6] flex items-center justify-between"
              >
                <span>
                  <span className="font-mono text-xs text-[#A87938] mr-3">0{idx + 1}</span>
                  {link.label}
                </span>
                <span className="text-base font-sans text-[#A87938]">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-5 border-t border-[#E5DAC6]">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onOpenInquiry) onOpenInquiry();
              }}
              className="w-full py-3.5 rounded-full bg-[#16181D] text-white text-sm font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              Let&apos;s Talk →
            </button>
          </div>
        </div>
      )}

      {/* LAYER 2: CLEAN DESKTOP & TABLET COMPOSITION (>= 768px) */}
      <div className="hidden md:grid relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid-cols-12 items-center gap-6 lg:gap-10 min-h-0 py-4">
        {/* LEFT COLUMN (Cols 1-4): Crystal-Clear Identity & CTA */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left min-w-0">
          <span className="hero-stagger-in inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E5DAC6] text-xs font-mono font-semibold text-[#525560] mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Available for AI &amp; Web Projects
          </span>

          <span className="hero-stagger-in block font-serif italic text-xl lg:text-2xl text-[#525560] leading-none mb-2">
            Hi, I&apos;m
          </span>

          <h1 className="hero-stagger-in font-serif leading-[0.95] tracking-tight mb-4 w-full">
            <span className="block text-4xl lg:text-[3.45rem] xl:text-[4.15rem] font-bold text-[#16181D]">
              Malik
            </span>
            <span className="block text-4xl lg:text-[3.45rem] xl:text-[4.15rem] font-bold text-[#A87938]">
              Abubakar
            </span>
          </h1>

          {/* Clear Typewriter Role */}
          <div className="hero-stagger-in text-base lg:text-xl xl:text-[1.38rem] font-bold tracking-tight mb-3 flex items-center min-h-[2rem] flex-wrap">
            <span className="text-[#16181D]">{ROTATING_ROLES[roleIndex].prefix}&nbsp;</span>
            <span className="text-[#A87938]">{currentText}</span>
            <span className="inline-block w-[2px] h-[0.92em] bg-[#A87938] ml-1 align-middle animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#4A4D58] text-sm lg:text-[1rem] leading-relaxed max-w-[360px] mb-6">
            BS Computer Science scholar (Islamabad) &amp; Saylor SWE (86.3%) crafting scalable MERN apps, AI integrations, and AWS cloud-ready software.
          </p>

          <div className="hero-stagger-in flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16181D] text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#A87938] transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              <span>View Work</span>
              <span>↗</span>
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, '#connect')}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-[#16181D]/20 bg-white/90 text-[#16181D] text-xs font-mono font-bold uppercase tracking-wider hover:border-[#A87938] hover:text-[#A87938] transition-all duration-300 cursor-pointer"
            >
              <span>Connect</span>
            </a>
          </div>
        </div>

        {/* CENTER COLUMN (Cols 5-8): Clean Portrait Without Any Circles */}
        <div
          ref={portraitWrapRef}
          className="col-span-4 relative flex items-center justify-center h-full min-h-[430px] lg:min-h-[530px] pointer-events-none will-change-transform"
        >
          <img
            src="/images/hero-portrait-cutout.png"
            alt="Malik Abubakar Portrait"
            className="hero-portrait-reveal relative z-20 w-full max-w-[330px] lg:max-w-[435px] xl:max-w-[485px] max-h-[64vh] lg:max-h-[70vh] h-auto object-contain object-bottom pointer-events-none select-none drop-shadow-[0_24px_48px_rgba(22,24,29,0.14)] translate-y-2"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
            loading="eager"
            decoding="async"
          />
        </div>

        {/* RIGHT COLUMN (Cols 9-12): Minimal Editorial Statement */}
        <div className="col-span-4 flex flex-col justify-center items-start text-left pl-2 lg:pl-8 xl:pl-10 min-w-0">
          <span className="hero-stagger-in block w-12 h-[2px] bg-[#A87938] mb-4 rounded-full" aria-hidden="true" />

          <h2 className="hero-stagger-in font-serif text-3xl lg:text-[2.65rem] xl:text-[3.1rem] font-bold leading-[1.06] tracking-tight text-[#16181D]">
            Turning Ideas
            <span className="block text-[#A87938]">
              Into Reality
            </span>
          </h2>

          <p className="hero-stagger-in mt-3.5 text-sm lg:text-base text-[#525560] leading-relaxed max-w-[300px]">
            3+ years building full-stack products &amp; AI workflows, 2+ years freelance consulting, and hackathon winner.
          </p>

          <a
            href="#certifications"
            onClick={(e) => handleSmoothScroll(e, '#certifications')}
            className="hero-stagger-in mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#A87938] hover:text-[#16181D] transition-colors"
          >
            <span>Explore Education &amp; Wins</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* LAYER 3: CLEAN MOBILE VIEWPORT (< 768px) — NO RINGS, CLEAR TYPOGRAPHY */}
      <div className="md:hidden relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-3 text-center">
        <span className="hero-stagger-in inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#E5DAC6] text-[11px] font-mono font-semibold text-[#525560] mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Open for AI, Web &amp; Cloud Work
        </span>

        <div className="relative flex items-center justify-center my-1 pointer-events-none">
          <img
            src="/images/hero-portrait-cutout.png"
            alt="Malik Abubakar Portrait"
            className="hero-portrait-reveal relative z-20 w-[210px] sm:w-[240px] h-auto object-contain select-none drop-shadow-[0_18px_32px_rgba(22,24,29,0.16)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="mt-2.5 flex flex-col items-center max-w-[340px]">
          <span className="hero-stagger-in font-serif italic text-lg text-[#525560] leading-none mb-1">
            Hi, I&apos;m
          </span>

          <h1 className="hero-stagger-in font-serif text-[2.3rem] sm:text-5xl font-bold leading-[0.96] tracking-tight text-[#16181D]">
            Malik <span className="text-[#A87938]">Abubakar</span>
          </h1>

          <div className="hero-stagger-in mt-2.5 px-3.5 py-1 rounded-full bg-white/90 border border-[#E5DAC6] text-xs sm:text-sm font-bold tracking-tight flex items-center justify-center min-h-[1.85rem]">
            <span className="text-[#16181D]">{ROTATING_ROLES[roleIndex].prefix}&nbsp;</span>
            <span className="text-[#A87938]">{currentText}</span>
            <span className="inline-block w-[1.5px] h-[0.85em] bg-[#A87938] ml-1 align-middle animate-pulse" />
          </div>

          <p className="hero-stagger-in text-[#525560] text-[13px] leading-relaxed mt-2.5 px-1">
            BS CS (National University, Islamabad) • Saylor SWE (86.3%) • MERN, AI &amp; Cloud Engineer.
          </p>

          <div className="hero-stagger-in flex items-center justify-center gap-3 mt-4">
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, '#projects')}
              className="px-5 py-2.5 rounded-full bg-[#16181D] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm"
            >
              View Work ↗
            </a>
            <a
              href="#connect"
              onClick={(e) => handleSmoothScroll(e, '#connect')}
              className="px-5 py-2.5 rounded-full border border-[#E5DAC6] bg-white/90 text-[#16181D] text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              Connect
            </a>
          </div>
        </div>
      </div>

      {/* LAYER 4: BOTTOM SCROLL CUE */}
      <div className="relative w-full flex flex-col items-center pointer-events-none z-20 shrink-0 pb-4">
        <div className="flex flex-col items-center pointer-events-auto">
          <a
            href="#statement"
            onClick={(e) => handleSmoothScroll(e, '#statement')}
            className="w-8 h-8 rounded-full border border-[#E5DAC6] bg-white/90 flex items-center justify-center text-[#16181D] hover:bg-[#16181D] hover:text-white transition-all duration-300 shadow-2xs cursor-pointer animate-bounce"
            aria-label="Scroll down to Next Section"
          >
            <span className="text-xs leading-none">⌄</span>
          </a>
        </div>
      </div>
    </section>
  );
}
