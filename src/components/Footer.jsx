import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowUpRight } from "lucide-react";

export { Footer } from "./Footer.tsx";

export default function Footer({ onOpenInquiry }) {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Karachi",
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-wrap">
      <div className="footer-inner">
        <div>
          <h4 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-[#121214]">
            {PERSONAL_INFO.fullName}
          </h4>
          <span className="text-meta block mt-1">
            BS CS (National Uni, PK) • Saylor SWE ’26 • AI, Cloud &amp; Freelance Engineer
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <div className="text-meta font-bold text-[#121214]">
            WEB • AI • CLOUD • DESIGN
          </div>
          {onOpenInquiry && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenInquiry();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121214] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#A87938] transition-colors cursor-pointer"
              data-cursor="link"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight size={13} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-5">
          <span className="text-meta">PKT {timeStr}</span>
          <button
            onClick={scrollToTop}
            className="text-meta font-bold cursor-pointer hover:opacity-80"
            style={{ color: "var(--accent-gold)" }}
            data-cursor="link"
          >
            TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
