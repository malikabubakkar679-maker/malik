import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cloud, Cpu, GraduationCap, Award, Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Architectural Ring Paths
export const RING_PATHS = [
  "M63.82 409.55C63.71 407.98 63.31 403.27 63.17 400.13C63.03 396.99 62.95 393.83 62.98 390.68C63.01 387.53 63.12 384.37 63.33 381.22C63.54 378.07 63.87 374.93 64.26 371.80C64.66 368.67 65.14 365.54 65.70 362.43C66.26 359.32 66.89 356.21 67.62 353.14C68.35 350.06 69.17 347.01 70.08 343.98C70.99 340.95 72.01 337.95 73.09 334.98C74.17 332.01 75.33 329.05 76.57 326.14C77.81 323.23 79.11 320.35 80.51 317.51C81.91 314.67 83.39 311.87 84.95 309.12C86.51 306.37 88.14 303.66 89.85 301.00C91.55 298.34 93.34 295.73 95.18 293.16C97.02 290.59 98.91 288.05 100.87 285.58C102.84 283.11 104.88 280.70 106.97 278.34C109.06 275.98 111.23 273.68 113.44 271.43C115.65 269.18 117.93 266.99 120.25 264.86C122.57 262.73 124.95 260.66 127.38 258.65C129.81 256.64 132.29 254.70 134.82 252.82C137.35 250.94 139.92 249.12 142.54 247.37C145.16 245.62 147.82 243.92 150.51 242.29C153.20 240.66 155.92 239.07 158.69 237.57C161.46 236.07 164.27 234.63 167.11 233.28C169.96 231.93 172.84 230.66 175.76 229.46C178.68 228.26 181.64 227.15 184.61 226.10C187.58 225.05 190.58 224.05 193.60 223.14C196.62 222.23 199.66 221.39 202.73 220.64C205.80 219.89 208.89 219.23 212.00 218.64C215.11 218.05 218.23 217.55 221.36 217.11C224.49 216.67 227.77 216.31 230.79 216.01C233.81 215.71 238.05 215.45 239.50 215.34",
  "M122.52 484.49C121.83 483.37 119.70 480.04 118.37 477.77C117.04 475.50 115.77 473.19 114.54 470.86C113.31 468.53 112.12 466.16 111.02 463.77C109.92 461.38 108.90 458.94 107.93 456.49C106.96 454.04 106.05 451.55 105.20 449.05C104.35 446.55 103.54 444.03 102.82 441.49C102.09 438.95 101.43 436.38 100.85 433.80C100.27 431.22 99.78 428.61 99.34 426.00C98.90 423.39 98.49 420.76 98.18 418.13C97.87 415.50 97.63 412.86 97.48 410.21C97.33 407.56 97.30 404.90 97.30 402.25C97.30 399.60 97.33 396.94 97.47 394.29C97.61 391.64 97.85 389.00 98.15 386.36C98.45 383.73 98.85 381.10 99.29 378.48C99.73 375.87 100.23 373.25 100.81 370.67C101.39 368.09 102.06 365.52 102.78 362.97C103.50 360.42 104.28 357.89 105.13 355.38C105.97 352.87 106.88 350.37 107.85 347.91C108.82 345.45 109.87 343.02 110.97 340.61C112.07 338.20 113.22 335.82 114.44 333.47C115.66 331.12 116.95 328.80 118.29 326.52C119.64 324.24 121.05 322.00 122.51 319.80C123.97 317.60 125.49 315.43 127.06 313.30C128.63 311.17 130.23 309.06 131.91 307.02C133.59 304.98 135.34 303.00 137.14 301.06C138.94 299.12 140.80 297.25 142.70 295.41C144.60 293.57 146.53 291.77 148.52 290.03C150.51 288.29 152.53 286.60 154.61 284.98C156.69 283.36 158.83 281.81 160.99 280.29C163.15 278.77 165.33 277.30 167.55 275.88C169.77 274.46 172.02 273.09 174.31 271.79C176.60 270.49 178.93 269.24 181.28 268.06C183.63 266.88 186.02 265.75 188.43 264.69C190.84 263.63 193.29 262.66 195.75 261.71C198.21 260.76 200.67 259.81 203.17 258.97C205.67 258.13 208.19 257.36 210.73 256.65C213.27 255.94 215.83 255.31 218.41 254.73C220.99 254.14 223.58 253.60 226.18 253.14C228.78 252.68 231.40 252.30 234.03 251.99C236.66 251.69 239.30 251.49 241.94 251.31C244.58 251.13 247.23 250.95 249.88 250.90C252.53 250.85 255.19 250.89 257.84 251.01C260.49 251.13 263.13 251.38 265.77 251.64C268.41 251.90 271.07 252.22 273.68 252.58C276.29 252.94 280.15 253.59 281.44 253.79",
  "M1032.50 215.26C1034.08 215.36 1038.82 215.57 1041.96 215.85C1045.11 216.13 1048.25 216.49 1051.37 216.93C1054.49 217.88 1060.70 218.48 1063.79 219.08C1066.87 219.78 1069.92 220.56 1072.97 221.34C1076.00 222.21 1079.01 223.13 1082.02 224.05C1085.02 225.01 1087.98 226.07 1090.94 227.12C1093.88 228.25 1096.78 229.46 1099.68 230.67C1102.54 231.98 1105.37 233.34 1108.20 234.70C1111.00 236.13 1113.77 237.62 1116.54 239.11C1119.27 240.65 1121.96 242.27 1124.65 243.89C1127.30 245.59 1129.90 247.35 1132.51 249.10C1135.07 250.92 1137.59 252.80 1140.11 254.68C1142.60 256.61 1145.02 258.61 1147.44 260.61C1149.82 262.68 1152.13 264.81 1154.45 266.94C1156.72 269.12 1158.91 271.38 1161.10 273.63C1163.22 275.97 1165.29 278.34 1167.36 280.71C1169.36 283.15 1171.31 285.62 1173.26 288.09C1175.16 290.61 1176.99 293.17 1178.82 295.74C1180.58 298.35 1182.27 301.01 1183.96 303.67C1185.56 306.39 1187.11 309.14 1188.66 311.89C1190.17 314.67 1191.58 317.49 1192.99 320.31C1194.34 323.17 1195.56 326.08 1196.78 328.99C1197.88 331.95 1198.93 334.93 1199.98 337.91C1200.97 340.91 1201.86 343.94 1202.75 346.97C1203.56 350.02 1204.28 353.09 1205.00 356.16C1205.63 359.25 1206.18 362.35 1206.73 365.45C1207.20 368.57 1207.57 371.70 1207.94 374.83C1208.22 377.97 1208.42 381.11 1208.62 384.25C1208.75 387.40 1208.78 390.54 1208.81 393.68C1208.73 396.96 1208.62 399.96 1208.51 402.96C1208.19 407.11 1208.10 408.54 1208.10 408.54",
  "M552.50 599.50C550.59 598.76 544.83 596.65 541.05 595.09C537.27 593.53 533.52 591.87 529.82 590.11C526.12 588.35 522.47 586.48 518.87 584.51C515.27 582.54 511.71 580.47 508.21 578.32C504.71 576.17 501.26 573.91 497.86 571.59C494.46 569.27 491.10 566.87 487.81 564.38C484.52 561.89 481.27 559.32 478.11 556.66C474.95 554.00 471.85 551.25 468.84 548.41C465.82 545.57 462.89 542.64 460.02 539.64C457.15 536.64 454.35 533.55 451.64 530.40C448.93 527.25 446.28 524.03 443.75 520.73C441.22 517.43 438.80 514.03 436.46 510.58C434.12 507.13 431.86 503.62 429.70 500.05C427.54 496.48 425.45 492.85 423.49 489.16C421.53 485.47 419.69 481.71 417.93 477.91C416.17 474.11 414.52 470.26 412.95 466.38C411.38 462.50 409.86 458.59 408.48 454.63C407.10 450.67 405.83 446.65 404.67 442.62C403.51 438.59 402.45 434.52 401.52 430.42C400.59 426.32 399.77 422.18 399.09 418.03C398.41 413.88 397.86 409.70 397.42 405.52C396.98 401.34 396.65 397.13 396.45 392.93C396.25 388.73 396.16 384.52 396.20 380.31C396.24 376.10 396.41 371.89 396.68 367.69C396.95 363.49 397.34 359.30 397.84 355.13C398.34 350.96 398.95 346.79 399.68 342.65C400.41 338.51 401.25 334.39 402.21 330.30C403.17 326.21 404.25 322.14 405.43 318.12C406.62 314.10 407.92 310.11 409.32 306.16C410.72 302.21 412.25 298.30 413.84 294.43C415.43 290.56 417.11 286.72 418.89 282.94C420.67 279.16 422.55 275.42 424.53 271.74C426.50 268.06 428.59 264.43 430.74 260.85C432.89 257.27 435.12 253.73 437.46 250.28C439.80 246.83 442.25 243.44 444.79 240.14C447.33 236.84 449.98 233.61 452.70 230.46C455.42 227.31 458.23 224.23 461.12 221.24C464.01 218.25 467.00 215.37 470.05 212.55C473.10 209.73 476.21 206.98 479.39 204.32C482.56 201.66 485.80 199.08 489.10 196.58C492.40 194.08 495.76 191.67 499.17 189.34C502.58 187.01 506.06 184.78 509.57 182.62C513.08 180.46 516.63 178.36 520.23 176.35C523.83 174.34 527.47 172.42 531.16 170.58C534.85 168.74 538.58 166.97 542.35 165.31C546.12 163.65 549.93 162.07 553.77 160.59C557.61 159.11 561.50 157.70 565.41 156.41C569.32 155.12 573.27 153.91 577.25 152.82C581.23 151.73 585.24 150.74 589.27 149.86C593.30 148.98 597.35 148.19 601.43 147.53C605.50 146.87 609.61 146.33 613.72 145.89C617.83 145.45 621.95 145.13 626.07 144.90C630.20 144.67 634.34 144.53 638.47 144.50C642.61 144.47 646.75 144.53 650.88 144.70C655.01 144.87 659.15 145.16 663.27 145.54C667.39 145.92 671.51 146.42 675.61 147.01C679.71 147.60 683.81 148.28 687.88 149.07C691.95 149.86 696.02 150.74 700.05 151.74C704.08 152.74 708.10 153.85 712.08 155.06C716.06 156.27 720.01 157.58 723.93 159.00C727.84 160.42 731.74 161.94 735.57 163.58C739.41 165.22 743.20 166.98 746.94 168.83C750.68 170.68 754.39 172.61 758.03 174.66C761.67 176.71 765.26 178.85 768.78 181.11C772.30 183.37 775.74 185.75 779.13 188.20C782.52 190.65 785.85 193.19 789.12 195.80C792.39 198.41 795.60 201.09 798.73 203.87C801.86 206.65 804.93 209.52 807.89 212.48C810.85 215.44 813.71 218.50 816.49 221.63C819.27 224.76 821.98 227.97 824.60 231.24C827.22 234.51 829.78 237.83 832.22 241.23C834.66 244.63 837.02 248.10 839.27 251.63C841.52 255.16 843.67 258.77 845.73 262.41C847.79 266.05 849.78 269.75 851.65 273.49C853.52 277.24 855.28 281.04 856.94 284.88C858.60 288.72 860.15 292.61 861.59 296.54C863.03 300.47 864.45 304.77 865.58 308.44C866.71 312.11 867.90 316.86 868.36 318.54",
];

const ABOUT_STAGES = [
  { id: "01", label: "Identity" },
  { id: "02", label: "Academics" },
  { id: "03", label: "Web, AI & Cloud" },
  { id: "04", label: "Stack & Freelance" },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const ringsRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);
  const stage4Ref = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const stRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.5}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(3, Math.floor(self.progress * 4));
            setActiveStage(idx);
          },
        },
      });

      stRef.current = tl.scrollTrigger;

      tl.to(ringsRef.current, { rotation: 48, scale: 1.07, ease: "none", duration: 12 }, 0);
      tl.to(imageWrapRef.current, { y: -14, scale: 1.03, ease: "none", duration: 12 }, 0);

      // Stage 1 -> Stage 2
      tl.to(stage1Ref.current, { opacity: 0, y: -36, ease: "power2.inOut", duration: 1.1 }, 1.4);
      tl.fromTo(
        stage2Ref.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
        2.6
      );

      // Stage 2 -> Stage 3
      tl.to(stage2Ref.current, { opacity: 0, y: -36, ease: "power2.in", duration: 1.1 }, 4.8);
      tl.fromTo(
        stage3Ref.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 1.1 },
        6.0
      );

      // Stage 3 -> Stage 4
      tl.to(stage3Ref.current, { opacity: 0, y: -36, ease: "power2.in", duration: 1.1 }, 8.2);
      tl.fromTo(
        stage4Ref.current,
        { opacity: 0, y: 32, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 1.2 },
        9.4
      );

      tl.to({}, { duration: 1.2 });
    }, sectionRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const jumpToStage = (idx) => {
    setActiveStage(idx);
    if (stRef.current) {
      const st = stRef.current;
      const targetY = st.start + (st.end - st.start) * (idx / 3.5);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full h-[100dvh] bg-[#FAF8F5] text-[#121214] select-none overflow-hidden flex flex-col justify-between py-4 sm:py-7 lg:py-9 px-4 sm:px-8 lg:px-14"
    >
      {/* Warm Ambient Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(235,222,202,0.52)_0%,transparent_72%)] z-0"
        aria-hidden="true"
      />

      {/* Rotating Architectural Rings */}
      <div
        ref={ringsRef}
        className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center will-change-transform"
      >
        <svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-[0.13] stroke-[#121214]" aria-hidden="true">
          {RING_PATHS.map((d, idx) => (
            <path key={idx} d={d} fill="none" strokeWidth="1.2" strokeLinecap="round" />
          ))}
        </svg>
      </div>

      {/* Top Navigation & Progress Row */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 border-b border-[#121214]/12 pb-3 shrink-0">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#A87938]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D6A13D]" />
          <span>ABOUT ABUBAKAR</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {ABOUT_STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => jumpToStage(idx)}
              className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeStage === idx
                  ? "bg-[#121214] text-[#FAF8F5] shadow-sm"
                  : "bg-white/85 text-[#5E6068] border border-[#E5DAC6] hover:border-[#A87938]"
              }`}
            >
              {st.id} <span className="hidden sm:inline">• {st.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Stage: New Podium Portrait + Rich 4-Chapter Engineer Story */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-12 min-h-0 my-auto py-1 sm:py-2">
        {/* Portrait Column — Abubakar Keynote / Podium Portrait */}
        <div className="lg:col-span-5 flex items-center justify-center min-h-0">
          <div
            ref={imageWrapRef}
            className="relative w-full max-w-[205px] sm:max-w-[265px] lg:max-w-[410px] aspect-[4/4.5] rounded-3xl overflow-hidden border-[1.5px] border-[#D6A13D]/55 bg-gradient-to-b from-[#F5EEE2] via-[#EFE5D5] to-[#E6D9C3] shadow-[0_26px_65px_rgba(32,35,43,0.14)] will-change-transform"
          >
            <img
              src="/images/abubakar-podium.jpg"
              alt="Abubakar speaking at podium"
              className="w-full h-full object-cover object-[center_14%] contrast-[1.03] saturate-[1.02]"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121214]/90 via-[#121214]/50 to-transparent pointer-events-none" />
            <div className="hidden sm:flex absolute top-3 left-3 items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#121214]/75 backdrop-blur-md border border-[#D6A13D]/40 text-white pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6A13D]" />
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#F4D594]">
                BS CS • SWE ’26
              </span>
            </div>
            <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-white pointer-events-none">
              <span className="font-mono text-[9.5px] sm:text-[11px] font-bold uppercase tracking-widest text-[#F3D79B]">
                ABUBAKAR
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/85">
                AI • CLOUD • FREELANCE
              </span>
            </div>
          </div>
        </div>

        {/* Animated Pinned Narrative Stages */}
        <div className="lg:col-span-7 relative w-full h-[220px] sm:h-[270px] lg:h-[400px] flex items-center">
          {/* STAGE 1: Identity & Mission */}
          <div
            ref={stage1Ref}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              01 // SOFTWARE ENGINEER &amp; TECH SPEAKER
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.85rem] font-black uppercase tracking-tight text-[#121214] leading-[0.95]">
              HI, I&apos;M <span className="text-[#A87938]">ABUBAKAR</span>
            </h2>
            <p className="font-serif italic text-base sm:text-2xl lg:text-[1.75rem] text-[#353740] mt-3 sm:mt-4 leading-snug max-w-2xl mx-auto lg:mx-0">
              “Computer Scientist, Full-Stack Web &amp; AI Engineer turning bold ideas into fast, cloud-ready digital products.”
            </p>
            <div className="hidden sm:flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-5">
              <span className="px-3 py-1 rounded-full bg-white border border-[#E5DAC6] font-mono text-[11px] font-bold text-[#121214]">
                National University, PK
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#E5DAC6] font-mono text-[11px] font-bold text-[#A87938]">
                Saylor University SWE (2026)
              </span>
              <span className="px-3 py-1 rounded-full bg-[#121214] font-mono text-[11px] font-bold text-[#FAF8F5]">
                3+ Yrs Web &amp; AI • 2+ Yrs Freelance
              </span>
            </div>
          </div>

          {/* STAGE 2: Education & Credentials */}
          <div
            ref={stage2Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              02 // COMPUTER SCIENCE &amp; SOFTWARE ENGINEERING
            </span>
            <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-[#121214] leading-snug">
              Academic Depth Meets Real Engineering
            </h3>
            <p className="font-sans text-sm sm:text-lg lg:text-xl font-medium text-[#2A2B32] mt-3 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Pursuing <strong className="text-[#121214]">BS Computer Science</strong> at{" "}
              <span className="font-bold text-[#A87938]">National University, Pakistan</span> alongside completing{" "}
              <strong className="text-[#121214]">Software Engineering</strong> at{" "}
              <span className="font-bold text-[#A87938]">Saylor University (2026)</span> — mastering algorithms, distributed systems, and production software architecture.
            </p>
          </div>

          {/* STAGE 3: 3+ Years Web & AI, Cloud Computing & 2+ Years Freelance */}
          <div
            ref={stage3Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2">
              03 // 3+ YRS WEB &amp; AI • CLOUD • 2+ YRS FREELANCE
            </span>
            <p className="font-sans text-sm sm:text-xl lg:text-[1.48rem] font-medium text-[#22242C] leading-[1.48] max-w-2xl mx-auto lg:mx-0">
              With{" "}
              <span className="font-bold text-[#121214] underline decoration-[#D6A13D] decoration-2 underline-offset-4">
                3+ years in Web Apps &amp; AI
              </span>{" "}
              and{" "}
              <span className="font-bold text-[#121214] underline decoration-[#D6A13D] decoration-2 underline-offset-4">
                2+ years Freelancing
              </span>
              , I architect scalable SaaS platforms, intelligent LLM workflows, and{" "}
              <span className="font-bold text-[#A87938]">Cloud Computing</span> deployments built for reliability, speed, and client growth.
            </p>
          </div>

          {/* STAGE 4: Advanced Capabilities Badges */}
          <div
            ref={stage4Ref}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-center items-center lg:items-start text-center lg:text-left will-change-transform"
          >
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#A87938] mb-2.5">
              04 // ENGINEERING ARSENAL
            </span>
            <h3 className="font-display text-xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-[#121214] mb-4 leading-tight">
              AI SYSTEMS, CLOUD &amp; FULL-STACK CRAFT.
            </h3>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-[#E5DAC6] shadow-xs text-[#121214] font-semibold text-xs sm:text-sm">
                <Cpu className="w-4 h-4 text-[#A87938]" />
                <span>AI &amp; LLMs (3+ Yrs)</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-[#E5DAC6] shadow-xs text-[#121214] font-semibold text-xs sm:text-sm">
                <Cloud className="w-4 h-4 text-[#2563EB]" />
                <span>Cloud Computing</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-[#E5DAC6] shadow-xs text-[#121214] font-semibold text-xs sm:text-sm">
                <GraduationCap className="w-4 h-4 text-[#121214]" />
                <span>BS CS • National Uni</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-[#E5DAC6] shadow-xs text-[#121214] font-semibold text-xs sm:text-sm">
                <Award className="w-4 h-4 text-[#A87938]" />
                <span>Saylor SWE (2026)</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#121214] border border-[#121214] shadow-xs text-[#FAF8F5] font-semibold text-xs sm:text-sm">
                <Briefcase className="w-4 h-4 text-[#D6A13D]" />
                <span>Freelance (2+ Yrs)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Progress Hint */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between border-t border-[#121214]/10 pt-2.5 font-mono text-[10px] sm:text-xs text-[#686870] shrink-0">
        <span className="font-bold text-[#121214]">
          CHAPTER 0{activeStage + 1} / 04
        </span>
        <span>Scroll down to explore Abubakar&apos;s journey</span>
      </div>
    </section>
  );
}
