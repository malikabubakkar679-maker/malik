import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

export default function DarkFeatureSection({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    let step = 0;
    const lines = 6;

    const render = () => {
      step += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = `rgba(214, 161, 61, ${0.14 + l * 0.06})`;

        for (let x = 0; x <= width; x += 14) {
          const y =
            height * 0.5 +
            Math.sin(x * 0.005 + step + l * 0.75) * 48 +
            Math.cos(x * 0.003 - step) * 26;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dark-reveal-item",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="dark-feature-section">
      <div className="dark-canvas-container">
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      </div>

      <div className="dark-feature-inner">
        <div className="dark-reveal-item badge-tag badge-tag-dark" style={{ alignSelf: "flex-start" }}>
          <Sparkles size={13} color="var(--accent-gold)" />
          <span>CREATIVE TECH &amp; EXPERIMENTAL WORK</span>
        </div>

        <h2 className="dark-reveal-item dark-feature-title">
          BUILDING DIGITAL <br />
          <span style={{ color: "var(--accent-gold)" }}>EXPERIENCES.</span>
        </h2>

        <div
          className="dark-reveal-item"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem" }}
        >
          <p style={{ maxWidth: 620, color: "var(--text-dark-secondary)", fontSize: "clamp(0.98rem, 1.5vw, 1.15rem)", lineHeight: "1.75" }}>
            Combining high-performance software architecture with cinematic GSAP motion and real-time WebGL graphics to turn ambitious ideas into memorable digital products.
          </p>

          <button
            onClick={() => {
              soundEngine.playWhoosh("open");
              onOpenInquiry?.();
            }}
            className="btn-primary-editorial"
            style={{ background: "var(--accent-gold)", color: "#121214", fontWeight: 700 }}
            data-cursor="link"
          >
            <span>START A CONVERSATION</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
