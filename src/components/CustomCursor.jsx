import React, { useEffect, useRef, useState } from "react";
import { soundEngine } from "../utils/audioUtils";

export default function CustomCursor() {
  const followerRef = useRef(null);
  const dotRef = useRef(null);
  const [cursorState, setCursorState] = useState("");
  const [cursorLabel, setCursorLabel] = useState("");
  const [isCoarse] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(pointer: coarse)").matches
      : false
  );

  const mousePos = useRef({ x: -100, y: -100 });
  const followerPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef(null);
  const isAnimating = useRef(false);
  const lastStateRef = useRef("");
  const lastLabelRef = useRef("");

  useEffect(() => {
    if (isCoarse) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setOpacity = (val) => {
      if (dotRef.current) dotRef.current.style.opacity = val;
      if (followerRef.current) followerRef.current.style.opacity = val;
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const render = () => {
      const dx = mousePos.current.x - followerPos.current.x;
      const dy = mousePos.current.y - followerPos.current.y;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        followerPos.current.x = mousePos.current.x;
        followerPos.current.y = mousePos.current.y;
        if (followerRef.current) {
          followerRef.current.style.transform = `translate3d(${followerPos.current.x}px, ${followerPos.current.y}px, 0) translate(-50%, -50%)`;
        }
        isAnimating.current = false;
        animFrameId.current = null;
        return;
      }

      followerPos.current.x = lerp(followerPos.current.x, mousePos.current.x, 0.18);
      followerPos.current.y = lerp(followerPos.current.y, mousePos.current.y, 0.18);

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerPos.current.x}px, ${followerPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!isAnimating.current) {
        isAnimating.current = true;
        animFrameId.current = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      setOpacity("1");

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      startLoop();
    };

    const handleMouseLeave = () => setOpacity("0");
    const handleMouseEnter = () => setOpacity("1");

    // Global event delegation for cursor states (only triggers React update when state changes)
    const handleMouseOver = (e) => {
      const target = e.target.closest("[data-cursor], a, button, input, textarea, .clickable");
      let nextState = "";
      let nextLabel = "";

      if (target) {
        const customType = target.getAttribute("data-cursor");
        if (customType === "project") {
          nextState = "hover-project";
          nextLabel = "VIEW";
          soundEngine.playHover();
        } else if (customType === "explore") {
          nextState = "hover-explore";
          nextLabel = "EXPLORE";
          soundEngine.playHover();
        } else if (customType === "drag") {
          nextState = "hover-drag";
          nextLabel = "DRAG";
        } else if (customType === "open") {
          nextState = "hover-project";
          nextLabel = "OPEN";
          soundEngine.playHover();
        } else {
          nextState = "hover-link";
        }
      }

      if (nextState !== lastStateRef.current) {
        lastStateRef.current = nextState;
        setCursorState(nextState);
      }
      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isCoarse]);

  if (isCoarse) {
    return null;
  }

  return (
    <>
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{
          opacity: 0,
          left: 0,
          top: 0,
          willChange: "transform",
        }}
      />

      {/* Fluid Lerp Follower with stateful context labels */}
      <div
        ref={followerRef}
        className={`cursor-follower ${cursorState}`}
        style={{
          opacity: 0,
          left: 0,
          top: 0,
          willChange: "transform",
        }}
      >
        {cursorLabel && <span className="cursor-label">{cursorLabel}</span>}
      </div>
    </>
  );
}
