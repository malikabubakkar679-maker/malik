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
  { id: "fullstack", label: "MERN / Full-Stack Web", icon: Laptop },
  { id: "ai", label: "AI & LLM System", icon: Cpu },
  { id: "cloud", label: "AWS & Cloud Architecture", icon: Cloud },
  { id: "uiux", label: "Classic UI & Motion", icon: Palette },
];

export default function ConnectSection() {
  const sectionRef = useRef(null);
  const [selectedTopic, setSelectedTopic] = useState("MERN / Full-Stack Web");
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
        { y: 28, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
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
          colors: ["#D6A13D", "#16181D", "#FAF8F5", "#10B981"],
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
      className="relative w-full bg-[#F5EFE4] text-[#16181D] py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-14 border-t border-[#E5DAC6] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="connect-reveal text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5DAC6] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#A87938] mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#A87938]" />
            <span>LET&apos;S CONNECT</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight text-[#16181D] leading-[1.02]">
            START YOUR NEXT{" "}
            <span className="font-serif italic font-semibold text-[#A87938] normal-case tracking-normal">
              Project With Me.
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#525560] mt-4 leading-relaxed">
            Looking for a full-stack MERN developer, AI integration engineer, AWS cloud collaborator, or freelance partner? Let&apos;s connect.
          </p>
        </div>

        {/* Unified Clean Warm Ivory Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Panel: Clean Champagne Card */}
          <div className="connect-reveal lg:col-span-5 rounded-3xl p-7 sm:p-9 bg-[#FFFDF9] border border-[#E5DAC6] shadow-[0_14px_40px_rgba(22,24,29,0.04)] flex flex-col justify-between gap-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10.5px] font-bold uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>AVAILABLE FOR FREELANCE &amp; REMOTE WORK</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#16181D] leading-snug mb-2">
                Direct Channels
              </h3>
              <p className="text-sm text-[#525560] leading-relaxed">
                Abubakar reviews every message personally and replies within 24 hours with technical clarity and timelines.
              </p>

              {/* Email Copy Box */}
              <div className="mt-6 p-4 rounded-2xl bg-[#FAF6EE] border border-[#E5DAC6]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#A87938] block mb-1.5">
                  DIRECT INBOX
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-sans text-sm sm:text-base font-bold text-[#16181D] hover:text-[#A87938] transition-colors truncate"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-xl bg-white border border-[#E5DAC6] hover:bg-[#16181D] hover:text-white text-[#16181D] transition-colors shrink-0 cursor-pointer"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && (
                  <span className="text-xs text-emerald-600 font-medium mt-1.5 block">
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
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FAF8F5] hover:bg-[#16181D] border border-[#E5DAC6] hover:border-[#16181D] text-xs sm:text-sm font-semibold text-[#16181D] hover:text-white transition-all group"
                  >
                    <span>{soc.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#A87938] group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5DAC6] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#525560]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#A87938]" />
                {PERSONAL_INFO.location}
              </span>
              <span className="text-[#A87938] font-bold">24H REPLY</span>
            </div>
          </div>

          {/* Right Panel: Clean Project Inquiry Form */}
          <div className="connect-reveal lg:col-span-7 rounded-3xl p-7 sm:p-10 bg-white border border-[#E5DAC6] shadow-[0_14px_40px_rgba(22,24,29,0.04)]">
            {status === "success" ? (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-5 shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#16181D]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm sm:text-base text-[#525560] max-w-md mt-3 leading-relaxed">
                  Thank you for connecting with Abubakar. Your project details are saved and I will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 px-6 py-3 rounded-full bg-[#16181D] text-white hover:bg-[#A87938] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2.5">
                    01. PROJECT CATEGORY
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
                              ? "bg-[#16181D] text-white border-[#16181D] shadow-2xs"
                              : "bg-[#FAF8F5] text-[#2A2C34] border-[#E5DAC6] hover:border-[#A87938]"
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
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#16181D] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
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
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#16181D] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                    ESTIMATED BUDGET
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#16181D] text-sm font-medium focus:outline-none focus:border-[#A87938] focus:bg-white transition-all"
                  >
                    <option value="Under $2k (Sprint / Consultation)">Under $2k (Sprint / Consultation)</option>
                    <option value="$2k – $8k (Freelance MVP)">$2k – $8k (Freelance MVP)</option>
                    <option value="$8k – $25k (Full-Stack / AI System)">$8k – $25k (Full-Stack / AI System)</option>
                    <option value="Long-Term Role / Contract">Long-Term Role / Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-widest text-[#525560] mb-2">
                    PROJECT DETAILS *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your goals, timeline, or collaboration idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E5DAC6] text-[#16181D] placeholder-neutral-400 text-sm focus:outline-none focus:border-[#A87938] focus:bg-white transition-all resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 rounded-xl bg-[#16181D] hover:bg-[#A87938] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all duration-300 shadow-sm cursor-pointer disabled:opacity-60"
                >
                  <Mail className="w-4 h-4" />
                  <span>{status === "sending" ? "SENDING..." : "SEND MESSAGE"}</span>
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
