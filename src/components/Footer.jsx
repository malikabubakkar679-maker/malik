import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { soundEngine } from "../utils/audioUtils";
import { ArrowUpRight } from "lucide-react";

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
    <footer className="w-full bg-[#FFFFFF] text-[#191919] py-10 sm:py-12 px-4 sm:px-8 lg:px-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h4 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-[#191919]">
            {PERSONAL_INFO.fullName}
          </h4>
          <span className="font-mono text-xs text-[#5C5A55] block mt-1">
            BS CS (Islamabad) • Saylor SWE (86.3%) • MERN, AI &amp; AWS Cloud
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#5C5A55]">
            WEB • AI • CLOUD • NOTION UI
          </div>
          {onOpenInquiry && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenInquiry();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#191919] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#B07D32] transition-colors cursor-pointer"
              data-cursor="link"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight size={13} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-5 font-mono text-xs">
          <span className="text-[#5C5A55]">PKT {timeStr}</span>
          <button
            onClick={scrollToTop}
            className="font-bold cursor-pointer hover:opacity-80 text-[#B07D32]"
            data-cursor="link"
          >
            TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
