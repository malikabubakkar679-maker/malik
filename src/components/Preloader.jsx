import React, { useEffect, useState, useRef } from "react";
import { soundEngine } from "../utils/audioUtils";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      const step = Math.floor(Math.random() * 7) + 6;
      current += step;

      if (current >= 100) {
        current = 100;
        setPercent(100);
        clearInterval(interval);

        setTimeout(() => {
          setIsFinished(true);
          soundEngine.playWhoosh("open");
          onCompleteRef.current?.();

          setTimeout(() => {
            setIsRemoved(true);
          }, 760);
        }, 180);
      } else {
        setPercent(current);
      }
    }, 32);

    return () => clearInterval(interval);
  }, []);

  if (isRemoved) return null;

  return (
    <div className={`editorial-preloader ${isFinished ? "finished" : ""}`}>
      <div className="preloader-box">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
          <span>workspace / abubakar-zewar</span>
        </div>

        <div className="preloader-monogram text-[#0F172A]">{PERSONAL_INFO.initials}</div>

        <div className="preloader-name text-[#0F172A]">{PERSONAL_INFO.fullName}</div>

        <div className="preloader-divider-wrap">
          <div className="preloader-progress-track bg-[#E2E8F0]">
            <div
              className="preloader-progress-bar bg-[#2563EB]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="preloader-counter-text font-mono text-[#2563EB]">
            {percent.toString().padStart(2, "0")}%
          </div>
        </div>

        <div className="preloader-sub text-[#5C5A55]">
          SOFTWARE ENGINEER • AI, MERN &amp; AWS CLOUD
        </div>
      </div>
    </div>
  );
}
