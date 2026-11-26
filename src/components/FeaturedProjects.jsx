import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Eight Ribbon Cards mapped to local guaranteed assets & live project routes
const RIBBON_PROJECTS = [
  {
    caption: "Hayatabad School ERP",
    category: "Academic Management System",
    filterKey: "SOFTWARE",
    slug: "hayatabad-school-erp",
    liveUrl: "https://hyatabadschool.vercel.app/",
    posterUrl: "/images/projects/hayatabad-school.jpg",
    aspect: 1.72,
    tag: "01 / SOFTWARE",
  },
  {
    caption: "Foodie Pizza Delivery",
    category: "Online Ordering & Live Dispatch",
    filterKey: "WEB & APPS",
    slug: "foodie-pizza-delivery",
    liveUrl: "https://foodie-pizza.vercel.app/",
    posterUrl: "/images/projects/foodie-pizza.jpg",
    aspect: 1.68,
    tag: "02 / WEB & APPS",
  },
  {
    caption: "Emerging Edge LMS",
    category: "Interactive Video Curriculum",
    filterKey: "WEB & APPS",
    slug: "emerging-edge-lms",
    liveUrl: "https://school.emergingedge.tech/",
    posterUrl: "/images/projects/emerging-edge.jpg",
    aspect: 1.72,
    tag: "03 / ED-TECH",
  },
  {
    caption: "Veloce Luxury Shoes",
    category: "Editorial Sneaker Storefront",
    filterKey: "DESIGN SYSTEMS",
    slug: "veloce-luxury-footwear",
    liveUrl: "https://veloce-me.vercel.app/",
    posterUrl: "/images/projects/veloce-shoes.jpg",
    aspect: 1.78,
    tag: "04 / DESIGN SYSTEM",
  },
  {
    caption: "Federal College Portal",
    category: "Academic Admissions Hub",
    filterKey: "SOFTWARE",
    slug: "federal-college-portal",
    liveUrl: "https://fedralportal.oneapp.dev/",
    posterUrl: "/images/projects/federal-college.jpg",
    aspect: 1.62,
    tag: "05 / SOFTWARE",
  },
  {
    caption: "Tripora Expeditions",
    category: "Global Travel & Tour Booking",
    filterKey: "CREATIVE & 3D",
    slug: "tripora-travel-expeditions",
    liveUrl: "https://travel-tripora.vercel.app/",
    posterUrl: "/images/projects/tripora-travel.jpg",
    aspect: 1.66,
    tag: "06 / CREATIVE & 3D",
  },
  {
    caption: "National University Hub",
    category: "Unified Institutional Portal",
    filterKey: "SOFTWARE",
    slug: "national-university-portal",
    liveUrl: "https://fedralportal.oneapp.dev/",
    posterUrl: "/images/malik-working.jpg",
    aspect: 1.56,
    tag: "07 / WEB PORTAL",
  },
  {
    caption: "AI & Cloud Studio Lab",
    category: "WebGL Shaders, LLMs & Motion",
    filterKey: "CREATIVE & 3D",
    slug: "",
    liveUrl: "https://github.com/malikabubakkar523",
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

// Harmonized Champagne Gold Floor Shader matching the Warm Cream Editorial Palette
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

  // Delicate architectural grid in warm bronze gold
  vec2 g = vec2(vUv.x * u_repeat.x, vFar * u_repeat.y);
  vec2 fw = fwidth(g);
  vec2 gridFract = abs(fract(g) - 0.5);
  float lineX = 1.0 - smoothstep(0.0, 1.45 * fw.x, gridFract.x);
  float lineY = 1.0 - smoothstep(0.0, 1.45 * fw.y, gridFract.y);
  float line = max(lineX, lineY);

  // Warm antique gold base instead of cold black wireframe
  vec3 goldBase = vec3(0.66, 0.48, 0.22);
  vec3 col = goldBase;

  // Soft tinted ambient reflection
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

  gl_FragColor = vec4(col, u_alpha * fade * line * xFade * 0.24);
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
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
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

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const H = Math.tan(((53.4 * Math.PI) / 180) / 2) * 41.18;
    let W = H * (vw / vh);
    let k = (2 * H) / vh;

    const reflTarget = new THREE.WebGLRenderTarget(
      Math.floor(vw / 2),
      Math.floor(vh / 2),
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
    );
    const reflCamera = camera.clone();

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
      grad.addColorStop(0.45, "rgba(18, 18, 20, 0.5)");
      grad.addColorStop(1, "rgba(18, 18, 20, 0.92)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h * 0.56, w, h * 0.44);

      const insetLeft = onPhone ? 14 * uVal : 28 * uVal;
      const insetRight = onPhone ? 14 * uVal : 28 * uVal;
      const insetBottom = onPhone ? 16 * uVal : 22 * uVal;

      ctx.font = `700 ${Math.max(10, 11 * uVal)}px "Space Grotesk", sans-serif`;
      ctx.fillStyle = "#F2CE84";
      ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
      ctx.shadowBlur = 10 * uVal;
      ctx.fillText(cardData.tag.toUpperCase(), insetLeft, h - insetBottom - 24 * uVal);

      const fontSize = onPhone ? 17 * uVal : 23 * uVal;
      ctx.font = `700 ${fontSize}px "Inter Tight", sans-serif`;
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
      ctx.shadowBlur = 14 * uVal;
      ctx.fillText(cardData.caption, insetLeft, h - insetBottom);

      const btnRadius = 13 * uVal;
      const btnCenterX = w - insetRight - btnRadius;
      const btnCenterY = h - insetBottom - btnRadius * 0.4;

      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 8 * uVal;
      ctx.beginPath();
      ctx.arc(btnCenterX, btnCenterY, btnRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#D6A13D";
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#121214";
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
        g.addColorStop(0, "#1E222A");
        g.addColorStop(1, "#352A1B");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 320);
        ctx.fillStyle = "rgba(214, 161, 61, 0.28)";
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
        bg.addColorStop(0, "#0D111C");
        bg.addColorStop(0.55, "#151A28");
        bg.addColorStop(1, "#241D14");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1024, 624);

        // Subtle architectural gold grid
        ctx.strokeStyle = "rgba(214, 161, 61, 0.14)";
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

        // Glow orb
        const orb = ctx.createRadialGradient(720, 210, 10, 720, 210, 240);
        orb.addColorStop(0, "rgba(214, 161, 61, 0.35)");
        orb.addColorStop(1, "rgba(214, 161, 61, 0)");
        ctx.fillStyle = orb;
        ctx.fillRect(420, 0, 604, 480);

        // Glass dashboard cards
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.strokeStyle = "rgba(214,161,61,0.45)";
        ctx.lineWidth = 2;
        ctx.fillRect(58, 58, 908, 410);
        ctx.strokeRect(58, 58, 908, 410);

        ctx.fillStyle = "#F2CE84";
        ctx.font = "bold 20px monospace";
        ctx.fillText("ABUBAKAR // AI & CLOUD ARCHITECTURE CONSOLE", 96, 118);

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
          ctx.fillStyle = "rgba(13,17,28,0.85)";
          ctx.fillRect(bx, 240, 255, 160);
          ctx.strokeStyle = "rgba(214,161,61,0.35)";
          ctx.strokeRect(bx, 240, 255, 160);
          ctx.fillStyle = "#A0AABF";
          ctx.font = "bold 16px monospace";
          ctx.fillText(m.k, bx + 22, 285);
          ctx.fillStyle = "#D6A13D";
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

      renderer.setSize(vw, vh);
      reflTarget.setSize(Math.floor(vw / 2), Math.floor(vh / 2));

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
    setIsReady(true);

    controlsRef.current = {
      next: () => {
        pending += isPhone ? 280 : 420;
      },
      prev: () => {
        pending -= isPhone ? 280 : 420;
      },
      gotoFilter: (filterName) => {
        const foundIdx = RIBBON_PROJECTS.findIndex((p) =>
          filterName === "ALL"
            ? true
            : p.filterKey === filterName || p.tag.toUpperCase().includes(filterName) || p.category.toUpperCase().includes(filterName)
        );
        if (foundIdx >= 0 && cards[foundIdx]) {
          target = cards[foundIdx].baseX + cards[foundIdx].width / 2 - vw / 2;
          setActiveProject(RIBBON_PROJECTS[foundIdx]);
        }
      },
    };

    const handleWheel = (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();

      let delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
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
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastPointerX = e.clientX;
      lastMoveTime = performance.now();
      dragDistance = 0;
      canvas.setPointerCapture?.(e.pointerId);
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
        hoveredCardIndex = foundHover;
        canvas.style.cursor = foundHover !== -1 ? "pointer" : "grab";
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

    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      let handled = true;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") target += 100;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") target -= 100;
      else if (e.key === "PageDown") target += 0.9 * vh;
      else if (e.key === "PageUp") target -= 0.9 * vh;
      else if (e.key === " ") target += (e.shiftKey ? -0.9 : 0.9) * vh;
      else handled = false;
      if (handled) e.preventDefault();
    };

    canvas.addEventListener("wheel", handleWheel, { passive: false });
    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("keydown", handleKeyDown);

    let resizeTimer = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!destroyed) computeLayout();
      }, 100);
    };
    window.addEventListener("resize", handleResize);

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        isSectionVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    sectionObserver.observe(container);

    const animate = (timestamp) => {
      if (destroyed) return;
      if (!isSectionVisible) {
        animId = requestAnimationFrame(animate);
        return;
      }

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

      cards.forEach((card, idx) => {
        card.alphaVal = THREE.MathUtils.lerp(card.alphaVal, 1.0, dt * 2.5);
        card.material.uniforms.u_alpha.value = card.alphaVal;

        const isHov = hoveredCardIndex === idx;
        const targetHov = isHov ? 1.0 : 0.0;
        card.hoverVal = THREE.MathUtils.lerp(
          card.hoverVal,
          targetHov,
          isHov ? 1 - Math.exp(-8 * dt) : 1 - Math.exp(-6 * dt)
        );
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
      if (frameCount % 8 === 0 && loopL > 0) {
        const norm = (((current % loopL) + loopL) % loopL) / loopL;
        const st = Math.min(3, Math.max(0, Math.floor(norm * 4)));
        setStageIndex(st);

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

      const shouldReflect = !isPhone && floorMesh.visible && (Math.abs(vel) > 0.0005 || isDragging || Math.abs(pending) > 0.01 || frameCount % 3 === 0);
      if (shouldReflect) {
        floorMesh.visible = false;
        renderer.setRenderTarget(reflTarget);
        renderer.clear();
        renderer.render(scene, reflCamera);
        renderer.setRenderTarget(null);
        floorMesh.visible = true;

        const reflViewProj = new THREE.Matrix4();
        reflViewProj.multiplyMatrices(reflCamera.projectionMatrix, reflCamera.matrixWorldInverse);
        floorMat.uniforms.u_reflViewProj.value.copy(reflViewProj);
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      if (animId) cancelAnimationFrame(animId);
      if (resizeTimer) clearTimeout(resizeTimer);
      sectionObserver.disconnect();

      canvas.removeEventListener("wheel", handleWheel);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("keydown", handleKeyDown);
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
      className="relative w-full py-14 md:py-20 text-neutral-900 select-none overflow-hidden flex flex-col items-center"
      style={{
        background:
          "linear-gradient(180deg, #FAF8F5 0%, #F7EFE2 35%, #F2E7D5 68%, #FAF8F5 100%)",
      }}
    >
      {/* Warm Radial Spotlight Behind 3D Stage */}
      <div
        className="absolute inset-x-0 top-[24%] h-[560px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 48%, rgba(214, 161, 61, 0.17) 0%, rgba(236, 222, 200, 0.45) 48%, transparent 76%)",
        }}
        aria-hidden="true"
      />

      {/* 1. Centered Header & Category Filter Pills */}
      <div className="projects-reveal relative z-20 flex flex-col items-center justify-center text-center mx-auto mb-5 sm:mb-7 px-4 max-w-4xl">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/92 border border-[#D6A13D]/40 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#A87938] mb-3 shadow-xs">
          SELECTED ARCHIVE • 3D STAGE
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tight text-[#121214] uppercase font-display leading-none">
          FEATURED PROJECTS
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-4">
          {PROJECT_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterSelect(cat)}
              className={`px-3.5 sm:px-4.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? "bg-[#121214] text-white shadow-sm ring-1 ring-[#D6A13D]/50"
                  : "bg-white/88 text-neutral-700 border border-[#D6A13D]/40 hover:border-[#A87938] hover:text-neutral-950"
              }`}
            >
              {cat === "ALL" ? "[ ALL ]" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2. 3D Curved Carousel Canvas Stage with Warm Horizon Backdrop */}
      <div
        ref={containerRef}
        className="projects-reveal relative w-full h-[380px] sm:h-[450px] md:h-[530px] overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-0"
          style={{
            background: "linear-gradient(to top, rgba(242, 231, 213, 0.72) 0%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        <canvas
          ref={canvasRef}
          id="gl"
          className="relative w-full h-full block z-10 touch-none cursor-grab active:cursor-grabbing"
          aria-hidden="true"
        />

        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center gap-1.5 pointer-events-none transition-opacity duration-700 ${
            isReady ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          <i className="inline-block h-0.5 w-11 bg-[#A87938] animate-pulse" />
          <i className="inline-block h-0.5 w-11 bg-[#A87938] animate-pulse" style={{ animationDelay: "120ms" }} />
          <i className="inline-block h-0.5 w-9 bg-[#A87938] animate-pulse" style={{ animationDelay: "240ms" }} />
        </div>
      </div>

      {/* Active Project Quick Spotlight Bar */}
      {activeProject && (
        <div className="projects-reveal relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 mt-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-3.5 rounded-2xl bg-white/92 backdrop-blur-md border border-[#D6A13D]/35 shadow-[0_10px_28px_rgba(32,35,43,0.06)]">
            <div className="text-center sm:text-left min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#A87938] block">
                {activeProject.tag} • {activeProject.category}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#121214] truncate">
                {activeProject.caption}
              </h3>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {activeProject.slug && (
                <Link
                  to={`/work/${activeProject.slug}`}
                  className="px-4 py-2 rounded-full border border-[#121214]/20 bg-[#FAF8F5] hover:bg-[#121214] hover:text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                >
                  Case Study →
                </Link>
              )}
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full bg-[#121214] hover:bg-[#D6A13D] hover:text-[#121214] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors"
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
          className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#D6A13D] hover:bg-[#c08d30] text-[#121214] text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          aria-label="Previous Project"
        >
          <span>←</span>
          <span className="hidden xs:inline sm:inline">PREVIOUS</span>
          <span className="xs:hidden">PREV</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 border border-[#D6A13D]/35 shadow-xs">
          <button
            onClick={handlePrev}
            className="hidden sm:inline-block p-1 text-neutral-700 hover:text-neutral-950 text-xs font-bold transition-transform active:scale-90 cursor-pointer"
            aria-label="Previous step"
          >
            ←
          </button>

          <div className="w-16 sm:w-32 h-1.5 bg-[#E7DCC9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#A87938] rounded-full transition-all duration-300"
              style={{ width: `${((stageIndex + 1) / 4) * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-1 px-0.5">
            {[0, 1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  stageIndex === dot ? "bg-[#121214] scale-125" : "bg-[#CBBBA0]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="hidden sm:inline-block p-1 text-neutral-700 hover:text-neutral-950 text-xs font-bold transition-transform active:scale-90 cursor-pointer"
            aria-label="Next step"
          >
            →
          </button>
        </div>

        <button
          onClick={handleNext}
          className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#121214] hover:bg-[#272932] text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm flex items-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 shrink-0"
          aria-label="Next Project"
        >
          <span>NEXT</span>
          <span>→</span>
        </button>
      </div>

      {/* 4. Stage Status Bar */}
      <div className="projects-reveal relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-8 flex items-center justify-between text-[10px] sm:text-xs font-mono text-neutral-600 mt-4 pt-3 border-t border-[#D6A13D]/30">
        <span className="uppercase font-bold tracking-wider text-[#121214]">
          STAGE 0{stageIndex + 1} OF 04
        </span>
        <span className="hidden sm:inline-block tracking-wider uppercase text-[#5E6068]">
          DRAG OR SWIPE TO EXPLORE • CLICK CARD TO LAUNCH
        </span>
        {activeProject ? (
          <a
            href={activeProject.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#121214] hover:text-[#A87938] font-bold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>LIVE PREVIEW</span>
            <span>↗</span>
          </a>
        ) : (
          <span className="text-[#121214] font-bold tracking-wider uppercase">EXPLORE WORK ↗</span>
        )}
      </div>

      <div className="sr-only overflow-hidden w-px h-px" id="list" aria-label="Featured work">
        {RIBBON_PROJECTS.map((item) => (
          <article key={item.caption}>
            <h2>{item.caption}</h2>
            <p>{item.category}</p>
            <a href={item.liveUrl} target="_blank" rel="noreferrer">
              {item.caption}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
