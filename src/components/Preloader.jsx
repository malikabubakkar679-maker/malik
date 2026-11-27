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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F7F6F3] border border-[#E7E5E0] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C5A55]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B07D32] animate-pulse" />
          <span>workspace / malik-abubakar</span>
        </div>

        <div className="preloader-monogram text-[#191919]">{PERSONAL_INFO.initials}</div>

        <div className="preloader-name text-[#191919]">{PERSONAL_INFO.fullName}</div>

        <div className="preloader-divider-wrap">
          <div className="preloader-progress-track bg-[#EFECE6]">
            <div
              className="preloader-progress-bar bg-[#191919]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="preloader-counter-text font-mono text-[#B07D32]">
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
