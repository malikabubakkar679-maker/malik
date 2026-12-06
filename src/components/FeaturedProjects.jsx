import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { soundEngine } from "../utils/audioUtils";

gsap.registerPlugin(ScrollTrigger);

const RIBBON_PROJECTS = [
  {
    caption: "Hayatabad School ERP",
    category: "Academic Management System",
    filterKey: "SOFTWARE",
    slug: "hayatabad-school-erp",
    liveUrl: "https://hyatabadschool.vercel.app/",
    posterUrl: "/images/projects/hayatabad-school.webp",
    aspect: 1.72,
    tag: "01 / SOFTWARE",
  },
  {
    caption: "Foodie Pizza Delivery",
    category: "Online Ordering & Live Dispatch",
    filterKey: "WEB & APPS",
    slug: "foodie-pizza-delivery",
    liveUrl: "https://foodie-pizza.vercel.app/",
    posterUrl: "/images/projects/foodie-pizza.webp",
    aspect: 1.68,
    tag: "02 / WEB & APPS",
  },
  {
    caption: "Emerging Edge LMS",
    category: "Interactive Video Curriculum",
    filterKey: "WEB & APPS",
    slug: "emerging-edge-lms",
    liveUrl: "https://school.emergingedge.tech/",
    posterUrl: "/images/projects/emerging-edge.webp",
    aspect: 1.72,
    tag: "03 / ED-TECH",
  },
  {
    caption: "Veloce Luxury Shoes",
    category: "Editorial Sneaker Storefront",
    filterKey: "DESIGN SYSTEMS",
    slug: "veloce-luxury-footwear",
    liveUrl: "https://veloce-me.vercel.app/",
    posterUrl: "/images/projects/veloce-shoes.webp",
    aspect: 1.78,
    tag: "04 / DESIGN SYSTEM",
  },
  {
    caption: "Federal College Portal",
    category: "Academic Admissions Hub",
    filterKey: "SOFTWARE",
    slug: "federal-college-portal",
    liveUrl: "https://fedralportal.oneapp.dev/",
    posterUrl: "/images/projects/federal-college.webp",
    aspect: 1.62,
    tag: "05 / SOFTWARE",
  },
  {
    caption: "Tripora Expeditions",
    category: "Global Travel & Tour Booking",
    filterKey: "CREATIVE & 3D",
    slug: "tripora-travel-expeditions",
    liveUrl: "https://travel-tripora.vercel.app/",
    posterUrl: "/images/projects/tripora-travel.webp",
    aspect: 1.66,
    tag: "06 / CREATIVE & 3D",
  },
  {
    caption: "National University Hub",
    category: "Unified Institutional Portal",
    filterKey: "SOFTWARE",
    slug: "national-university-portal",
    liveUrl: "https://fedralportal.oneapp.dev/",
    posterUrl: "/images/malik-working.webp",
    aspect: 1.56,
    tag: "07 / WEB PORTAL",
  },
  {
    caption: "AI & Cloud Studio Lab",
    category: "WebGL Shaders, LLMs & Motion",
    filterKey: "CREATIVE & 3D",
    slug: "",
    liveUrl: "https://github.com/malikabubakkar523-eng",
    posterUrl: "procedural:ai-cloud",
    aspect: 1.64,
    tag: "08 / AI & 3D",
  },
];

// Card Vertex Shader
const CARD_VERTEX_SHADER = `
uniform float u_sheetW;
uniform float u_sheetD;
uniform float u_sheetT;
uniform float u_sheetC;
uniform float u_sheetP;
uniform float u_sheetV;
uniform float u_leanA;
uniform float u_leanW;
uniform float u_diag;
uniform float u_axis;
uniform float u_dent;
uniform float u_hover;
uniform vec2 u_res;

varying vec3 vWorldPos;
varying vec2 vUv;

const float PI = 3.141592653589793;
const float BANK = -0.16;
const float REAR_Y = 0.1;
const float REAR_Z = 0.2;
const float VTWIST = 1.8;
const float TAIL = 1.0;
const float SHIFT = -0.2;

void main() {
  vUv = uv;
  vec3 p = position;

  vec2 q_uv = 2.0 * uv - 1.0;
  float dome = (1.0 - q_uv.x * q_uv.x) * (1.0 - q_uv.y * q_uv.y);
  p.z -= u_hover * u_dent * u_res.y * dome;

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vec3 wp = worldPos.xyz;

  if (u_axis > 0.5) {
    float tmp = wp.x;
    wp.x = wp.y;
    wp.y = tmp;
  }

  float wx = wp.x;
  float W = u_sheetW;
  float D = u_sheetD;
  float T = u_sheetT;
  float C = u_sheetC;
  float V = u_sheetV;

  float q = (wx / W) * T + SHIFT;
  float q2 = q * q;
  float eTail = exp(-TAIL * q2);

  float shapeVal = mix(1.0 - q2, sin(PI * q), C) * eTail;

  float bowlPrime = -2.0 * q * (1.0 + TAIL * (1.0 - q2));
  float essPrime = PI * cos(PI * q) - 2.0 * TAIL * q * sin(PI * q);
  float shapeSlope = mix(bowlPrime, essPrime, C) * exp(-q2);

  float rollAngle = BANK * (shapeSlope / PI) * C;

  if (V > 0.0) {
    float normX = abs(wx / W);
    rollAngle += VTWIST * V * smoothstep(0.3, 0.9, normX) * sign(wx / W);
  }

  float cr = cos(rollAngle);
  float sr = sin(rollAngle);
  float py = wp.y * cr - wp.z * sr;
  float pz = wp.y * sr + wp.z * cr;
  wp.y = py;
  wp.z = pz;

  wp.z -= D * shapeVal;
  wp.y += u_diag * wx;
  if (V > 0.0) {
    float m = 1.0 - smoothstep(-1.0, 0.3, wx / W);
    wp.y += REAR_Y * W * V * m;
    wp.z += REAR_Z * W * V * m;
  }

  if (abs(u_leanW) > 0.001) {
    float s = clamp(wx / u_leanW, -1.0, 1.0);
    float ramp = s * (1.5 - 0.5 * s * s);
    wp.z += u_leanA * ramp;
  }

  if (u_axis > 0.5) {
    float tmp = wp.x;
    wp.x = wp.y;
    wp.y = tmp;
  }

  vWorldPos = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;

// Card Fragment Shader
const CARD_FRAGMENT_SHADER = `
uniform sampler2D u_mediaTex;
uniform sampler2D u_overlayTex;
uniform vec4 u_crop;
uniform float u_sheetD;
uniform float u_sheetW;
uniform float u_sheetT;
uniform float u_sheetC;
uniform float u_leanA;
uniform float u_leanW;
uniform float u_shade;
uniform float u_shadeS;
uniform float u_corner;
uniform float u_aspect;
uniform float u_alpha;
uniform float u_hover;

varying vec3 vWorldPos;
varying vec2 vUv;

const float PI = 3.141592653589793;
const float BANK = -0.16;
const float TAIL = 1.0;
const float SHIFT = -0.2;

void main() {
  vec2 mediaUv = u_crop.xy + vUv * u_crop.zw;
  vec4 mediaCol = texture2D(u_mediaTex, mediaUv);
  vec4 overlayCol = texture2D(u_overlayTex, vUv);

  vec3 rgb = mix(mediaCol.rgb, overlayCol.rgb, overlayCol.a);

  float depth = clamp((u_sheetD - (-vWorldPos.z)) / (2.0 * max(u_sheetD, 0.001)), 0.0, 1.0);
  vec2 q_uv = 2.0 * vUv - 1.0;
  float dome = (1.0 - q_uv.x * q_uv.x) * (1.0 - q_uv.y * q_uv.y);
  depth = clamp(depth + u_hover * 0.15 * dome, 0.0, 1.0);
  rgb = mix(rgb, vec3(0.08), u_shade * 0.25 * depth);

  vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
  vec3 Vdir = normalize(cameraPosition - vWorldPos);

  float wx = vWorldPos.x;
  float q = (wx / max(u_sheetW, 0.001)) * u_sheetT + SHIFT;
  float bowlPrime = -2.0 * q * (1.0 + TAIL * (1.0 - q * q));
  float essPrime = PI * cos(PI * q) - 2.0 * TAIL * q * sin(PI * q);
  float shapeSlope = mix(bowlPrime, essPrime, u_sheetC) * exp(-q * q);
  float dzdx = -u_sheetD * shapeSlope * (u_sheetT / max(u_sheetW, 0.001));

  if (abs(u_leanW) > 0.001) {
    float s = clamp(wx / u_leanW, -1.0, 1.0);
    float leanSlope = 1.5 * (1.0 - s * s);
    dzdx += (u_leanA / u_leanW) * leanSlope;
  }

  vec3 normal = normalize(vec3(-dzdx, 0.0, 1.0));
  float rollAngle = BANK * (shapeSlope / PI) * u_sheetC;
  float cr = cos(rollAngle);
  float sr = sin(rollAngle);
  vec3 N = normalize(vec3(normal.x, normal.y * cr - normal.z * sr, normal.y * sr + normal.z * cr));

  rgb *= 1.0 - 0.12 * (1.0 - (dot(N, L) * 0.5 + 0.5));

  vec3 H = normalize(L + Vdir);
  float NdotH = max(dot(N, H), 0.0);
  float spec = pow(NdotH, 48.0) * 0.35;
  rgb += vec3(spec);

  vec2 p_box = abs(vUv - 0.5) * vec2(u_aspect, 1.0);
  vec2 r_box = vec2(u_aspect, 1.0) * 0.5 - vec2(u_corner);
  vec2 d_box = p_box - r_box;
  float dist = length(max(d_box, 0.0)) + min(max(d_box.x, d_box.y), 0.0) - u_corner;
  float cornerAlpha = 1.0 - smoothstep(-fwidth(dist) * 0.5, fwidth(dist) * 0.5, dist);

  gl_FragColor = vec4(rgb, cornerAlpha * u_alpha);
}
`;

// Floor Vertex Shader
const FLOOR_VERTEX_SHADER = `
uniform float u_o;
uniform float u_leanA;
uniform float u_leanW;

varying float vFar;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vFar = -wp.z / max(u_o, 0.001);

  if (abs(u_leanW) > 0.001) {
    float s = clamp(wp.x / u_leanW, -1.0, 1.0);
    float ramp = s * (1.5 - 0.5 * s * s);
    wp.z += u_leanA * ramp;
  }

  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// Crisp Architectural Emerald Grid Floor Shader
const FLOOR_FRAGMENT_SHADER = `
uniform float u_alpha;
uniform vec2 u_repeat;
uniform sampler2D u_reflTex;
uniform mat4 u_reflViewProj;
uniform float u_lightX;

varying float vFar;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  float fade = 1.0 - smoothstep(0.12, 0.88, vFar);

  vec2 g = vec2(vUv.x * u_repeat.x, vFar * u_repeat.y);
  vec2 fw = fwidth(g);
  vec2 gridFract = abs(fract(g) - 0.5);
  float lineX = 1.0 - smoothstep(0.0, 1.45 * fw.x, gridFract.x);
  float lineY = 1.0 - smoothstep(0.0, 1.45 * fw.y, gridFract.y);
  float line = max(lineX, lineY);

  vec3 emeraldBase = vec3(0.15, 0.39, 0.92);
  vec3 col = emeraldBase;

  vec4 reflCoord = u_reflViewProj * vec4(vWorldPos, 1.0);
  vec2 rUv = (reflCoord.xy / max(reflCoord.w, 0.0001)) * 0.5 + 0.5;
  rUv.x -= (vWorldPos.x - u_lightX) * 0.004 * abs(vFar);

  if (rUv.x >= 0.0 && rUv.x <= 1.0 && rUv.y >= 0.0 && rUv.y <= 1.0) {
    vec4 reflCol = texture2D(u_reflTex, rUv);
    float weight = vFar >= 0.0 ? exp(-6.0 * vFar) : exp(2.2 * vFar);
    float edges = smoothstep(0.0, 0.12, rUv.x) * smoothstep(1.0, 0.88, rUv.x) *
                  smoothstep(0.0, 0.12, rUv.y) * smoothstep(1.0, 0.88, rUv.y);
    col = mix(col, reflCol.rgb, 0.42 * weight * edges);
  }

  float xFade = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x);

  gl_FragColor = vec4(col, u_alpha * fade * line * xFade * 0.22);
}
`;

const PROJECT_FILTERS = ["ALL", "SOFTWARE", "WEB & APPS", "DESIGN SYSTEMS", "CREATIVE & 3D"];

export default function FeaturedProjects() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [activeProject, setActiveProject] = useState(RIBBON_PROJECTS[0]);
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [stageIndex, setStageIndex] = useState(0);
  const controlsRef = useRef({ next: () => {}, prev: () => {}, gotoFilter: () => {} });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-reveal",
        { y: 24, opacity: 0.14 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let destroyed = false;
    let cleanupScene = () => {};
    let loadObserver;

    const initializeScene = async () => {
    const THREE = await import("three");
    if (destroyed) return;

    let animId = null;
    let isSectionVisible = true;
    let frameCount = 0;
    let hasCenteredInitial = false;

    let vw = container.clientWidth || window.innerWidth;
    let vh = container.clientHeight || window.innerHeight;
    let isPhone = vw <= 649;
    let U = isPhone ? vw / 390 : vw / 1500;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(53.4, vw / vh, 0.1, 2000);
    camera.position.set(0, 0, 41.18);
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2));
    renderer.setSize(vw, vh);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const H = Math.tan(((53.4 * Math.PI) / 180) / 2) * 41.18;
    let W = H * (vw / vh);
    let k = (2 * H) / vh;

    const reflTarget = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(vw / 3)),
      Math.max(1, Math.floor(vh / 3)),
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
    );
    const reflCamera = camera.clone();
    const reflViewProj = new THREE.Matrix4();

    let target = 0;
    let current = 0;
    let pending = 0;
    let lastTime = performance.now();
    let lastEventTime = 0;
    let hoveredCardIndex = -1;

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let lastPointerX = 0;
    let lastMoveTime = 0;
    let dragDistance = 0;

    let loopL = 0;
    let loopLeft = 0;
    let cardH = 0;

    const cards = [];
    const cardGeom = new THREE.PlaneGeometry(1, 1, 96, 24);

    function createOverlayTexture(cardData, w, h, uVal, onPhone) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const s = (2 * dpr) / 1.5;
      const cvs = document.createElement("canvas");
      cvs.width = Math.max(1, Math.floor(w * s));
      cvs.height = Math.max(1, Math.floor(h * s));
      const ctx = cvs.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(cvs);

      ctx.scale(s, s);

      const grad = ctx.createLinearGradient(0, h * 0.56, 0, h);
      grad.addColorStop(0, "rgba(0, 0, 0, 0.0)");
      grad.addColorStop(0.45, "rgba(15, 23, 42, 0.52)");
      grad.addColorStop(1, "rgba(15, 23, 42, 0.92)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h * 0.56, w, h * 0.44);

      const insetLeft = onPhone ? 14 * uVal : 28 * uVal;
      const insetRight = onPhone ? 14 * uVal : 28 * uVal;
      const insetBottom = onPhone ? 16 * uVal : 22 * uVal;

      ctx.font = `700 ${Math.max(10, 11 * uVal)}px "JetBrains Mono", sans-serif`;
      ctx.fillStyle = "#93C5FD";
      ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
      ctx.shadowBlur = 10 * uVal;
      ctx.fillText(cardData.tag.toUpperCase(), insetLeft, h - insetBottom - 24 * uVal);

      const fontSize = onPhone ? 17 * uVal : 23 * uVal;
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
      ctx.shadowBlur = 14 * uVal;
      ctx.fillText(cardData.caption, insetLeft, h - insetBottom);

      const btnRadius = 13 * uVal;
      const btnCenterX = w - insetRight - btnRadius;
      const btnCenterY = h - insetBottom - btnRadius * 0.4;

      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 8 * uVal;
      ctx.beginPath();
      ctx.arc(btnCenterX, btnCenterY, btnRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#2563EB";
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.6 * uVal;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const a = 4.5 * uVal;

      ctx.beginPath();
      if (!onPhone) {
        ctx.moveTo(btnCenterX - a, btnCenterY);
        ctx.lineTo(btnCenterX + a, btnCenterY);
        ctx.moveTo(btnCenterX, btnCenterY - a);
        ctx.lineTo(btnCenterX, btnCenterY + a);
      } else {
        ctx.moveTo(btnCenterX - a, btnCenterY);
        ctx.lineTo(btnCenterX + a, btnCenterY);
        ctx.moveTo(btnCenterX + 0.2 * a, btnCenterY - 0.8 * a);
        ctx.lineTo(btnCenterX + a, btnCenterY);
        ctx.lineTo(btnCenterX + 0.2 * a, btnCenterY + 0.8 * a);
      }
      ctx.stroke();

      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      return tex;
    }

    function createPlaceholderTexture() {
      const cvs = document.createElement("canvas");
      cvs.width = 512;
      cvs.height = 320;
      const ctx = cvs.getContext("2d");
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 512, 320);
        g.addColorStop(0, "#0F172A");
        g.addColorStop(1, "#1E3A8A");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 320);
        ctx.fillStyle = "rgba(59, 130, 246, 0.24)";
        ctx.beginPath();
        ctx.arc(256, 150, 96, 0, Math.PI * 2);
        ctx.fill();
      }
      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }

    function createAiCloudPosterTexture() {
      const cvs = document.createElement("canvas");
      cvs.width = 1024;
      cvs.height = 624;
      const ctx = cvs.getContext("2d");
      if (ctx) {
        const bg = ctx.createLinearGradient(0, 0, 1024, 624);
        bg.addColorStop(0, "#0F172A");
        bg.addColorStop(0.55, "#1E3A8A");
        bg.addColorStop(1, "#172554");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1024, 624);

        ctx.strokeStyle = "rgba(96, 165, 250, 0.16)";
        ctx.lineWidth = 1;
        for (let x = 0; x <= 1024; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, 624);
          ctx.stroke();
        }
        for (let y = 0; y <= 624; y += 64) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(1024, y);
          ctx.stroke();
        }

        const orb = ctx.createRadialGradient(720, 210, 10, 720, 210, 240);
        orb.addColorStop(0, "rgba(59, 130, 246, 0.35)");
        orb.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = orb;
        ctx.fillRect(420, 0, 604, 480);

        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.strokeStyle = "rgba(96,165,250,0.45)";
        ctx.lineWidth = 2;
        ctx.fillRect(58, 58, 908, 410);
        ctx.strokeRect(58, 58, 908, 410);

        ctx.fillStyle = "#93C5FD";
        ctx.font = "bold 20px monospace";
        ctx.fillText("ABUBAKAR ZEWAR // AI & CLOUD LAB", 96, 118);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 44px sans-serif";
        ctx.fillText("LLM Agents • Docker • WebGL", 96, 192);

        const metrics = [
          { k: "RAG LATENCY", v: "42ms" },
          { k: "CLOUD UPTIME", v: "99.98%" },
          { k: "AI PIPELINES", v: "ACTIVE" },
        ];
        metrics.forEach((m, i) => {
          const bx = 96 + i * 285;
          ctx.fillStyle = "rgba(15,23,42,0.85)";
          ctx.fillRect(bx, 240, 255, 160);
          ctx.strokeStyle = "rgba(96,165,250,0.35)";
          ctx.strokeRect(bx, 240, 255, 160);
          ctx.fillStyle = "#94A3B8";
          ctx.font = "bold 16px monospace";
          ctx.fillText(m.k, bx + 22, 285);
          ctx.fillStyle = "#60A5FA";
          ctx.font = "bold 40px sans-serif";
          ctx.fillText(m.v, bx + 22, 355);
        });
      }
      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }

    const imgLoader = new THREE.TextureLoader();
    RIBBON_PROJECTS.forEach((item, index) => {
      const isProcedural = item.posterUrl.startsWith("procedural:");
      const fallbackTex = isProcedural ? createAiCloudPosterTexture() : createPlaceholderTexture();

      const mat = new THREE.ShaderMaterial({
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: CARD_FRAGMENT_SHADER,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        frustumCulled: false,
        uniforms: {
          u_sheetW: { value: W },
          u_sheetD: { value: 6.63 },
          u_sheetT: { value: 1.15 },
          u_sheetC: { value: 1.0 },
          u_sheetP: { value: 1.0 },
          u_sheetV: { value: 0.0 },
          u_leanA: { value: -0.12 * W },
          u_leanW: { value: W },
          u_diag: { value: 0.03 },
          u_axis: { value: 0.0 },
          u_dent: { value: 0.035 },
          u_hover: { value: 0.0 },
          u_res: { value: new THREE.Vector2(1, 1) },
          u_crop: { value: new THREE.Vector4(0, 0, 1, 1) },
          u_mediaTex: { value: fallbackTex },
          u_overlayTex: { value: new THREE.Texture() },
          u_shade: { value: 0.5 },
          u_shadeS: { value: 1.0 },
          u_corner: { value: 0.05 },
          u_aspect: { value: item.aspect },
          u_alpha: { value: 0.0 },
        },
      });

      if (!isProcedural) {
        imgLoader.load(
          item.posterUrl,
          (loadedTex) => {
            if (destroyed) return;
            loadedTex.colorSpace = THREE.SRGBColorSpace;
            loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
            loadedTex.magFilter = THREE.LinearFilter;
            loadedTex.generateMipmaps = true;
            loadedTex.needsUpdate = true;
            mat.uniforms.u_mediaTex.value = loadedTex;
            fallbackTex.dispose();
            wakeLoop();
          },
          undefined,
          () => {}
        );
      }

      const mesh = new THREE.Mesh(cardGeom, mat);
      scene.add(mesh);

      cards.push({
        data: item,
        index,
        mesh,
        material: mat,
        fallbackTex,
        overlayTex: null,
        width: 0,
        height: 0,
        baseX: 0,
        baseY: 0,
        hoverVal: 0,
        alphaVal: 0,
      });
    });

    const floorGeom = new THREE.PlaneGeometry(1, 1, 48, 24);
    floorGeom.rotateX(-Math.PI / 2);

    const floorMat = new THREE.ShaderMaterial({
      vertexShader: FLOOR_VERTEX_SHADER,
      fragmentShader: FLOOR_FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        u_alpha: { value: 0.0 },
        u_o: { value: 6 * H },
        u_leanA: { value: -0.12 * W },
        u_leanW: { value: W },
        u_repeat: { value: new THREE.Vector2(10, 10) },
        u_reflTex: { value: reflTarget.texture },
        u_reflViewProj: { value: new THREE.Matrix4() },
        u_lightX: { value: -0.6 * W },
      },
    });

    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.renderOrder = -1;
    scene.add(floorMesh);

    function computeLayout() {
      vw = container.clientWidth || window.innerWidth;
      vh = container.clientHeight || window.innerHeight;
      isPhone = vw <= 649;
      U = isPhone ? vw / 390 : vw / 1500;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2));
      renderer.setSize(vw, vh);
      reflTarget.setSize(Math.max(1, Math.floor(vw / 3)), Math.max(1, Math.floor(vh / 3)));

      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();

      reflCamera.aspect = camera.aspect;
      reflCamera.updateProjectionMatrix();

      W = H * camera.aspect;
      k = (2 * H) / vh;

      const gap = isPhone ? 16 * U : 14 * U;
      let runningOffset = 0;

      cardH = isPhone ? Math.min(0.56 * vh, 245) : Math.min(0.58 * vh, 315);

      cards.forEach((card) => {
        card.height = cardH;
        card.width = cardH * card.data.aspect;
        card.baseX = runningOffset;
        runningOffset += card.width + gap;

        const ma = 1600 / 900;
        const a = card.data.aspect;
        let scaleX = 1;
        let scaleY = 1;
        if (a > ma) scaleY = ma / a;
        else scaleX = a / ma;

        const offX = (1 - scaleX) / 2;
        const offY = (1 - scaleY) / 2;
        card.material.uniforms.u_crop.value.set(offX, offY, scaleX, scaleY);
        card.material.uniforms.u_aspect.value = a;
        card.material.uniforms.u_corner.value = (isPhone ? 16 * U : 20 * U) / cardH;
        card.material.uniforms.u_axis.value = 0.0;
        card.material.uniforms.u_shade.value = 0.0;
        card.material.uniforms.u_shadeS.value = 1.0;

        if (card.overlayTex) card.overlayTex.dispose();
        card.overlayTex = createOverlayTexture(card.data, card.width, card.height, U, isPhone);
        card.material.uniforms.u_overlayTex.value = card.overlayTex;
      });

      loopL = runningOffset;
      loopLeft = -(loopL - vw) / 2;

      if (!hasCenteredInitial && cards[0]) {
        const initX = cards[0].baseX + cards[0].width / 2 - vw / 2;
        target = initX;
        current = initX;
        hasCenteredInitial = true;
      }

      floorMesh.visible = true;
      const aFloor = -cardH * k * 0.5 - 0.06 * H;
      const oFloor = 4.2 * H;
      const nearFloor = Math.min(41.18 * (1 - Math.abs(aFloor) / H) + 0.2 * H, 41.18 * 0.8);
      floorMesh.scale.set(W * 2.2, 1, nearFloor + oFloor);
      floorMesh.position.set(0, aFloor, (nearFloor - oFloor) / 2);

      const cellSize = 0.26 * H;
      floorMat.uniforms.u_repeat.value.set((W * 2.2) / cellSize, oFloor / cellSize);
      floorMat.uniforms.u_o.value = oFloor;
      floorMat.uniforms.u_leanA.value = -0.12 * W;
      floorMat.uniforms.u_leanW.value = W;
      floorMat.uniforms.u_lightX.value = -0.6 * W;

      const mFloor = aFloor - 0.07 * H;
      reflCamera.position.set(0, 2 * mFloor - camera.position.y, camera.position.z);
      reflCamera.lookAt(0, 2 * mFloor, 0);
    }

    computeLayout();
    requestAnimationFrame(() => {
      if (!destroyed) setIsReady(true);
    });

    let needsRender = true;
    const wakeLoop = () => {
      needsRender = true;
      if (!destroyed && isSectionVisible && !document.hidden && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(animate);
      }
    };

    controlsRef.current = {
      next: () => {
        soundEngine.playClick();
        pending += isPhone ? 280 : 420;
        wakeLoop();
      },
      prev: () => {
        soundEngine.playClick();
        pending -= isPhone ? 280 : 420;
        wakeLoop();
      },
      gotoFilter: (filterName) => {
        soundEngine.playClick();
        const foundIdx = RIBBON_PROJECTS.findIndex((p) =>
          filterName === "ALL"
            ? true
            : p.filterKey === filterName ||
              p.tag.toUpperCase().includes(filterName) ||
              p.category.toUpperCase().includes(filterName)
        );
        if (foundIdx >= 0 && cards[foundIdx]) {
          target = cards[foundIdx].baseX + cards[foundIdx].width / 2 - vw / 2;
          setActiveProject(RIBBON_PROJECTS[foundIdx]);
          wakeLoop();
        }
      },
    };

    // Only intercept horizontal trackpad/Shift+wheel so normal vertical page scroll stays smooth
    const handleWheel = (e) => {
      if (e.ctrlKey) return;
      const isHorizontalScroll = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalScroll) return;

      e.preventDefault();
      let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= vh;

      const now = performance.now();
      const dtEvent = now - lastEventTime;
      lastEventTime = now;

      if (Math.abs(delta) >= 40 && dtEvent >= 30) {
        pending += delta * 1.25 * 2;
      } else {
        target += delta * 1.25;
      }
      wakeLoop();
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastPointerX = e.clientX;
      lastMoveTime = performance.now();
      dragDistance = 0;
      canvas.setPointerCapture?.(e.pointerId);
      wakeLoop();
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;
      const pointerX = clientX - rect.left;
      const pointerY = clientY - rect.top;

      if (isDragging) {
        const dx = lastPointerX - clientX;
        const moveDist = Math.hypot(clientX - dragStartX, clientY - dragStartY);
        dragDistance = moveDist;
        target += dx * 1.4;
        lastPointerX = clientX;
        lastMoveTime = performance.now();
        wakeLoop();
      }

      if (!isPhone && !isDragging) {
        let foundHover = -1;
        cards.forEach((card, idx) => {
          if (!card.screenRect) return;
          const { x, y, w, h } = card.screenRect;
          if (pointerX >= x - 12 && pointerX <= x + w + 12 && pointerY >= y - 12 && pointerY <= y + h + 12) {
            foundHover = idx;
          }
        });
        if (foundHover !== hoveredCardIndex) {
          hoveredCardIndex = foundHover;
          canvas.style.cursor = foundHover !== -1 ? "pointer" : "grab";
          wakeLoop();
        }
      }
    };

    const handlePointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);

      const dtPointer = Math.max(16, performance.now() - lastMoveTime);
      const deltaX = dragStartX - e.clientX;

      if (dtPointer < 150) {
        target += deltaX * 0.45;
      }
      wakeLoop();

      if (dragDistance < 6) {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        cards.forEach((card) => {
          if (!card.screenRect) return;
          const { x, y, w, h } = card.screenRect;
          if (clickX >= x && clickX <= x + w && clickY >= y && clickY <= y + h) {
            setActiveProject(card.data);
            if (card.data.liveUrl) {
              window.open(card.data.liveUrl, "_blank", "noopener,noreferrer");
            }
          }
        });
      }
    };

    let resizeTimer = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!destroyed) {
          computeLayout();
          wakeLoop();
        }
      }, 100);
    };
    window.addEventListener("resize", handleResize);

    canvas.addEventListener("wheel", handleWheel, { passive: false });
    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        isSectionVisible = entry.isIntersecting;
        if (isSectionVisible) {
          wakeLoop();
        } else if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.02 }
    );
    sectionObserver.observe(container);

    const handleVisibility = () => {
      if (!document.hidden && isSectionVisible) wakeLoop();
      else if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    function animate(timestamp) {
      animId = null;
      if (destroyed || !isSectionVisible || document.hidden) return;

      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;

      if (Math.abs(pending) > 0.05) {
        const ease = 1 - Math.pow(1 - 0.22, Math.min(dt * 60, 4));
        const deltaEase = pending * ease;
        target += deltaEase;
        pending -= deltaEase;
      } else if (pending !== 0) {
        target += pending;
        pending = 0;
      }

      target = current + Math.tanh((target - current) / vw) * vw;
      const ratio = Math.min(dt * 60, 2);
      current += (target - current) * 0.1 * ratio;

      const N = isPhone ? 320 : 550;
      const tVal = Math.tanh((target - current) / N);
      const vel = tVal * Math.abs(tVal);
      const r = Math.min(1, Math.abs(vel));

      const D = W * 0.2 * (1 + 1.1 * r);
      const V = r;

      floorMat.uniforms.u_alpha.value = THREE.MathUtils.lerp(floorMat.uniforms.u_alpha.value, 0.9, dt * 1.5);

      let anyAnimating =
        Math.abs(target - current) > 0.04 ||
        Math.abs(pending) > 0.04 ||
        isDragging ||
        floorMat.uniforms.u_alpha.value < 0.895;

      cards.forEach((card, idx) => {
        card.alphaVal = THREE.MathUtils.lerp(card.alphaVal, 1.0, dt * 2.5);
        card.material.uniforms.u_alpha.value = card.alphaVal;
        if (card.alphaVal < 0.996) anyAnimating = true;

        const isHov = hoveredCardIndex === idx;
        const targetHov = isHov ? 1.0 : 0.0;
        card.hoverVal = THREE.MathUtils.lerp(
          card.hoverVal,
          targetHov,
          isHov ? 1 - Math.exp(-8 * dt) : 1 - Math.exp(-6 * dt)
        );
        if (Math.abs(card.hoverVal - targetHov) > 0.004) anyAnimating = true;
        card.material.uniforms.u_hover.value = card.hoverVal;

        card.material.uniforms.u_sheetW.value = W;
        card.material.uniforms.u_sheetD.value = D;
        card.material.uniforms.u_sheetV.value = V;
        card.material.uniforms.u_leanA.value = -0.12 * W;
        card.material.uniforms.u_leanW.value = W;

        let x = card.baseX - current;
        const shifted = x - loopLeft;
        x = (((shifted % loopL) + loopL) % loopL) + loopLeft;

        const screenX = x;
        const screenY = isPhone ? (vh - card.height) * 0.42 : (vh - card.height) * 0.43;

        const worldX = (screenX + card.width / 2 - vw / 2) * k;
        const worldY = -(screenY + card.height / 2 - vh / 2) * k;
        card.mesh.position.set(worldX, worldY, 0);
        card.mesh.scale.set(card.width * k, card.height * k, 1);
        card.material.uniforms.u_res.value.set(card.width * k, card.height * k);

        card.screenRect = { x: screenX, y: screenY, w: card.width, h: card.height };
      });

      frameCount++;
      if ((frameCount % 8 === 0 || !anyAnimating) && loopL > 0) {
        const norm = (((current % loopL) + loopL) % loopL) / loopL;
        const st = Math.min(3, Math.max(0, Math.floor(norm * 4)));
        setStageIndex((prev) => (prev === st ? prev : st));

        let closestDist = Infinity;
        let closestCard = cards[0];
        cards.forEach((c) => {
          if (!c.screenRect) return;
          const centerOffset = Math.abs(c.screenRect.x + c.screenRect.w / 2 - vw / 2);
          if (centerOffset < closestDist) {
            closestDist = centerOffset;
            closestCard = c;
          }
        });
        if (closestCard) {
          setActiveProject((prev) => (prev?.caption === closestCard.data.caption ? prev : closestCard.data));
        }
      }

      const shouldReflect =
        !isPhone &&
        floorMesh.visible &&
        (Math.abs(vel) > 0.0005 || isDragging || Math.abs(pending) > 0.01 || needsRender);
      if (shouldReflect) {
        floorMesh.visible = false;
        renderer.setRenderTarget(reflTarget);
        renderer.clear();
        renderer.render(scene, reflCamera);
        renderer.setRenderTarget(null);
        floorMesh.visible = true;

        reflViewProj.multiplyMatrices(reflCamera.projectionMatrix, reflCamera.matrixWorldInverse);
        floorMat.uniforms.u_reflViewProj.value.copy(reflViewProj);
        needsRender = false;
      }

      renderer.render(scene, camera);

      if (anyAnimating) {
        animId = requestAnimationFrame(animate);
      }
    }

    animId = requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      if (animId) cancelAnimationFrame(animId);
      if (resizeTimer) clearTimeout(resizeTimer);
      sectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);

      canvas.removeEventListener("wheel", handleWheel);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("resize", handleResize);

      cards.forEach((card) => {
        if (card.material?.uniforms?.u_mediaTex?.value?.dispose) {
          card.material.uniforms.u_mediaTex.value.dispose();
        }
        if (card.overlayTex) card.overlayTex.dispose();
        card.material.dispose();
      });
      cardGeom.dispose();
      floorGeom.dispose();
      floorMat.dispose();
      reflTarget.dispose();
      renderer.dispose();
    };
    };

    const startScene = () => {
      if (destroyed) return;
      loadObserver?.disconnect();
      initializeScene()
        .then((cleanup) => {
          if (!cleanup) return;
          if (destroyed) cleanup();
          else cleanupScene = cleanup;
        })
        .catch((error) => {
          console.error("Unable to load the project showcase.", error);
        });
    };

    if ("IntersectionObserver" in window) {
      loadObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) startScene();
        },
        { rootMargin: "800px 0px" }
      );
      loadObserver.observe(container);
    } else {
      startScene();
    }

    return () => {
      destroyed = true;
      loadObserver?.disconnect();
      cleanupScene();
    };
  }, []);

  const handlePrev = () => controlsRef.current?.prev?.();
  const handleNext = () => controlsRef.current?.next?.();
  const handleFilterSelect = (cat) => {
    setSelectedFilter(cat);
    controlsRef.current?.gotoFilter?.(cat);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-14 md:py-20 bg-[#FFFFFF] text-[#0F172A] select-none overflow-hidden flex flex-col items-center border-t border-[#E2E8F0]"
    >
      {/* Ultra-Clean Ice Spotlight on Pure White Canvas */}
      <div
        className="absolute inset-x-0 top-[24%] h-[500px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 48%, rgba(219, 234, 254, 0.5) 0%, rgba(255,255,255,0) 72%)",
        }}
        aria-hidden="true"
      />

      {/* 1. Centered Header & Category Filter Pills */}
      <div className="projects-reveal relative z-20 flex flex-col items-center justify-center text-center mx-auto mb-5 sm:mb-7 px-4 max-w-4xl">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#1D4ED8] mb-3 shadow-xs">
          SELECTED ARCHIVE • 3D STAGE
        </span>
        <h2 className="text-[1.75rem] sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tight text-[#0F172A] uppercase font-display leading-none">
          FEATURED <span className="text-[#2563EB]">PROJECTS</span>
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-4">
          {PROJECT_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterSelect(cat)}
              className={`px-3.5 sm:px-4.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? "bg-[#2563EB] text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)]"
                  : "bg-[#FFFFFF] text-[#475569] border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#1D4ED8]"
              }`}
            >
              {cat === "ALL" ? "[ ALL ]" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2. 3D Curved Carousel Canvas Stage */}
      <div
        ref={containerRef}
        className="projects-reveal relative w-full h-[380px] sm:h-[450px] md:h-[530px] overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          id="gl"
          className="relative w-full h-full block z-10 touch-pan-y cursor-grab active:cursor-grabbing"
          aria-hidden="true"
        />

        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center gap-1.5 pointer-events-none transition-opacity duration-700 ${
            isReady ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          <i className="inline-block h-0.5 w-11 bg-[#2563EB] animate-pulse" />
          <i className="inline-block h-0.5 w-11 bg-[#2563EB] animate-pulse" style={{ animationDelay: "120ms" }} />
          <i className="inline-block h-0.5 w-9 bg-[#2563EB] animate-pulse" style={{ animationDelay: "240ms" }} />
        </div>
      </div>

      {/* Active Project Quick Spotlight Bar */}
      {activeProject && (
        <div className="projects-reveal relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 mt-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
            <div className="text-center sm:text-left min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#2563EB] block">
                {activeProject.tag} • {activeProject.category}
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-[#0F172A] truncate">
                {activeProject.caption}
              </h3>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {activeProject.slug && (
                <Link
                  to={`/work/${activeProject.slug}`}
                  className="px-4 py-2 rounded-full border border-[#CBD5E1] bg-[#FFFFFF] hover:border-[#2563EB] hover:text-[#1D4ED8] text-[#0F172A] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                >
                  Case Study →
                </Link>
              )}
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                Live Site ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 3. Carousel Navigation Controls */}
      <div className="projects-reveal relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-3 mt-4 sm:mt-5">
        <button
          onClick={handlePrev}
          className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1E40AF] text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-xs flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          aria-label="Previous Project"
        >
          <span>←</span>
          <span className="hidden xs:inline sm:inline">PREVIOUS</span>
          <span className="xs:hidden">PREV</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs">
          <button
            onClick={handlePrev}
            className="hidden sm:inline-block p-1 text-[#475569] hover:text-[#2563EB] text-xs font-bold transition-transform active:scale-90 cursor-pointer"
            aria-label="Previous step"
          >
            ←
          </button>

          <div className="w-16 sm:w-32 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
              style={{ width: `${((stageIndex + 1) / 4) * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-1 px-0.5">
            {[0, 1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  stageIndex === dot ? "bg-[#2563EB] scale-125" : "bg-[#CBD5E1]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="hidden sm:inline-block p-1 text-[#475569] hover:text-[#2563EB] text-xs font-bold transition-transform active:scale-90 cursor-pointer"
            aria-label="Next step"
          >
            →
          </button>
        </div>

        <button
          onClick={handleNext}
          className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          aria-label="Next Project"
        >
          <span>NEXT</span>
          <span>→</span>
        </button>
      </div>

      {/* 4. Stage Status Bar */}
      <div className="projects-reveal relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-8 flex items-center justify-between text-[10px] sm:text-xs font-mono text-[#64748B] mt-4 pt-3 border-t border-[#E2E8F0]">
        <span className="uppercase font-bold tracking-wider text-[#0F172A]">
          STAGE 0{stageIndex + 1} OF 04
        </span>
        <span className="hidden sm:inline-block tracking-wider uppercase text-[#64748B]">
          DRAG OR SWIPE TO EXPLORE • CLICK CARD TO LAUNCH
        </span>
        {activeProject ? (
          <a
            href={activeProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F172A] hover:text-[#2563EB] font-bold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>LIVE PREVIEW</span>
            <span>↗</span>
          </a>
        ) : (
          <span className="text-[#0F172A] font-bold tracking-wider uppercase">EXPLORE WORK ↗</span>
        )}
      </div>

      <div className="sr-only overflow-hidden w-px h-px" id="list" aria-label="Featured work">
        {RIBBON_PROJECTS.map((item) => (
          <article key={item.caption}>
            <h2>{item.caption}</h2>
            <p>{item.category}</p>
            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
              {item.caption}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
