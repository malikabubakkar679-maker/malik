import React, { useEffect, useState, useRef } from "react";
import { soundEngine } from "../utils/audioUtils";
import { PERSONAL_INFO } from "../data/portfolioData";

const SESSION_KEY = "az_preloader_seen";

function shouldSkipPreloader() {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Preloader({ onComplete }) {
  const [skip] = useState(shouldSkipPreloader);
  const [percent, setPercent] = useState(skip ? 100 : 0);
  const [isFinished, setIsFinished] = useState(skip);
  const [isRemoved, setIsRemoved] = useState(skip);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (skip) {
      onCompleteRef.current?.();
      return;
    }

    let finishTimer;
    let removeTimer;
    let current = 0;

    const interval = setInterval(() => {
      const step = Math.floor(Math.random() * 12) + 14;
      current = Math.min(100, current + step);
      setPercent(current);

      if (current >= 100) {
        clearInterval(interval);
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Ignore storage restrictions
        }

        finishTimer = setTimeout(() => {
          setIsFinished(true);
          soundEngine.playWhoosh("open");
          onCompleteRef.current?.();

          removeTimer = setTimeout(() => {
            setIsRemoved(true);
          }, 440);
        }, 60);
      }
    }, 24);

    return () => {
      clearInterval(interval);
      if (finishTimer) clearTimeout(finishTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, [skip]);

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
