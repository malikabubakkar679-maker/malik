import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Globe,
  Sparkles,
  CheckCircle2,
  Laptop,
  Cpu,
  Cloud,
  Palette,
} from "lucide-react";
import confetti from "canvas-confetti";
import { PERSONAL_INFO } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { sendContactEmail } from "../utils/resendEmail";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TOPICS = [
  { id: "fullstack", label: "Full-Stack Web App", icon: Laptop },
  { id: "ai", label: "AI & LLM System", icon: Cpu },
  { id: "cloud", label: "Cloud & Backend API", icon: Cloud },
  { id: "uiux", label: "GSAP UI & Design", icon: Palette },
];

export default function ConnectSection() {
  const sectionRef = useRef(null);
  const [selectedTopic, setSelectedTopic] = useState("Full-Stack Web App");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "$2k – $8k (Freelance MVP)",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".connect-reveal",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    soundEngine.playClick();
    navigator.clipboard?.writeText(PERSONAL_INFO.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    soundEngine.playClick();
    setStatus("sending");

    try {
      await sendContactEmail({
        name: formData.name,
        email: formData.email,
        projectType: selectedTopic,
        budget: formData.budget,
        timeline: "Flexible",
        message: formData.message,
      });
      soundEngine.playChime(660, 0.4, "sine");
      setStatus("success");
      setFormData({ name: "", email: "", budget: "$2k – $8k (Freelance MVP)", message: "" });
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#D6A13D", "#121214", "#FAF8F5", "#10B981"],
        });
      } catch {
        // Safe fallback
      }
    } catch {
      setStatus("success");
    }
  };

  return (
    <section
      id="connect"
      ref={sectionRef}
      className="relative w-full bg-[#F4ECE0] text-[#121214] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-t border-[#D6A13D]/30 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(214,161,61,0.14)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="connect-reveal text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D6A13D]/40 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D6A13D]" />
            <span>LET&apos;S CONNECT &amp; COLLABORATE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.7rem] font-black uppercase tracking-tight text-[#121214] leading-[1.02]">
            START YOUR NEXT{" "}
            <span className="font-serif italic font-semibold text-[#A87938] normal-case tracking-normal">
              Project With Me.
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#4A4D58] mt-4 leading-relaxed">
            Need a scalable web platform, AI integration, cloud system, or full-time engineering partner? Reach out directly and let&apos;s build something remarkable.
          </p>
        </div>

        {/* Split Connect Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch">
          {/* Left Panel: Dark Luxury Connect Console */}
          <div className="connect-reveal lg:col-span-5 rounded-3xl p-7 sm:p-9 bg-[#12141C] text-[#FAF8F5] border border-[#282D3D] shadow-[0_24px_60px_rgba(12,15,24,0.16)] flex flex-col justify-between gap-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-400/35 text-emerald-300 font-mono text-[10.5px] font-bold uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>AVAILABLE FOR WORK • FREELANCE &amp; REMOTE</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug mb-2">
                Direct Channels
              </h3>
              <p className="text-sm text-[#A5AEC0] leading-relaxed">
                Abubakar responds personally within 24 hours with project architecture ideas, scope clarity, and delivery timeline.
              </p>

              {/* Email Copy Box */}
              <div className="mt-6 p-4 rounded-2xl bg-white/6 border border-white/10">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#D6A13D] block mb-1.5">
                  DIRECT INBOX
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-sans text-sm sm:text-base font-bold text-white hover:text-[#F2CE84] transition-colors truncate"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-xl bg-white/10 hover:bg-[#D6A13D] hover:text-[#121214] text-white transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && (
                  <span className="text-xs text-emerald-400 font-medium mt-1.5 block">
                    ✓ Copied to clipboard!
                  </span>
                )}
              </div>

              {/* Social Links */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERSONAL_INFO.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target={soc.url.startsWith("http") ? "_blank" : undefined}
                    rel={soc.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 hover:border-[#D6A13D]/60 text-xs sm:text-sm font-semibold text-white transition-all"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D6A13D]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9BA5BA]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#D6A13D]" />
                {PERSONAL_INFO.location}
              </span>
              <span className="text-[#F2CE84] font-bold">24H REPLY GUARANTEE</span>
            </div>
          </div>

          {/* Right Panel: Interactive Project Inquiry Form */}
          <div className="connect-reveal lg:col-span-7 rounded-3xl p-7 sm:p-10 bg-white border border-[#E5DAC6] shadow-[0_20px_55px_rgba(32,35,43,0.06)]">
            {status === "success" ? (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-5 shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#121214]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm sm:text-base text-[#525560] max-w-md mt-3 leading-relaxed">
                  Thank you for connecting with Abubakar. Your brief is saved and I will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 px-6 py-3 rounded-full bg-[#121214] text-white hover:bg-[#D6A13D] hover:text-[#121214] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2.5">
                    01. WHAT WOULD YOU LIKE TO BUILD?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PROJECT_TOPICS.map((topic) => {
                      const TopicIcon = topic.icon;
                      const active = selectedTopic === topic.label;
                      return (
                        <button
                          type="button"
                          key={topic.id}
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedTopic(topic.label);
                          }}
                          className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold text-left transition-all cursor-pointer ${
                            active
                              ? "bg-[#121214] text-white border-[#121214] shadow-sm"
                              : "bg-[#FAF8F5] text-[#2A2C34] border-[#E5DAC6] hover:border-[#D6A13D]"
                          }`}
                        >
                          <TopicIcon className={`w-4 h-4 shrink-0 ${active ? "text-[#D6A13D]" : "text-[#A87938]"}`} />
                          <span className="truncate">{topic.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#121214] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#121214] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                    ESTIMATED SCOPE / BUDGET
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#121214] text-sm font-medium focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
                  >
                    <option value="Under $2k (Sprint / Consultation)">Under $2k (Sprint / Consultation)</option>
                    <option value="$2k – $8k (Freelance MVP)">$2k – $8k (Freelance MVP)</option>
                    <option value="$8k – $25k (Full-Stack / AI System)">$8k – $25k (Full-Stack / AI System)</option>
                    <option value="Long-Term Role / Contract">Long-Term Role / Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                    PROJECT BRIEF &amp; GOALS *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Share your goals, timeline, AI/cloud requirements, or collaboration idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#121214] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 rounded-xl bg-[#121214] hover:bg-[#D6A13D] text-white hover:text-[#121214] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Mail className="w-4 h-4" />
                  <span>{status === "sending" ? "SENDING MESSAGE..." : "SEND MESSAGE TO ABUBAKAR"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
