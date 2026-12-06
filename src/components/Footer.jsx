import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowUpRight } from "lucide-react";

function PakistanClock() {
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

  return <span className="text-[#475569]">PKT {timeStr}</span>;
}

export default function Footer({ onOpenInquiry }) {
  const scrollToTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#FFFFFF] text-[#0F172A] py-10 sm:py-12 px-4 sm:px-8 lg:px-14 border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h4 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-[#0F172A]">
            {PERSONAL_INFO.fullName}
          </h4>
          <span className="font-mono text-xs text-[#475569] block mt-1">
            Malik Abubakkar • BS CS (Islamabad) • Freelance Web, App &amp; AI Engineer
          </span>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 mt-2.5 font-mono text-[11px] text-[#475569]">
            {PERSONAL_INFO.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                target={soc.url.startsWith("http") ? "_blank" : undefined}
                rel={soc.url.startsWith("http") ? "me noopener noreferrer" : undefined}
                className="hover:text-[#2563EB] transition-colors"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#64748B]">
            WEB • AI • CLOUD • SYSTEMS
          </div>
          {onOpenInquiry && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenInquiry();
              }}
              className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full bg-[#0F172A] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#2563EB] transition-colors cursor-pointer"
              data-cursor="link"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight size={13} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-5 font-mono text-xs">
          <PakistanClock />
          <button
            onClick={scrollToTop}
            className="font-bold cursor-pointer hover:opacity-80 text-[#2563EB]"
            data-cursor="link"
          >
            TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
