import React, { useEffect, useRef, useState } from "react";
import { Layout } from "antd";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Renderer, Camera, Geometry, Program, Mesh } from "ogl";
import {
  CompassOutlined,
  UserAddOutlined,
  ArrowRightOutlined,
  DownOutlined,
  ExperimentOutlined,
  GlobalOutlined,
  TeamOutlined,
  EnvironmentOutlined,
  CodeOutlined,
  TrophyOutlined,
  RocketOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import SvgComponent from "../assets/textura.jsx";
import proyectos from "../data/proyectos.json";
import "./particles.css";

/* =========================
   ENLACE DE REGISTRO
========================= */
const JOIN_FORM_URL = "https://tally.so/r/VLV7eM";

/* =========================
   FRASES EN LOOP DEL HERO
   (edita/agrega frases aquí)
========================= */
const TAGLINES = [
  ">_Observa el universo",
  "¡Open Science, Open Tools!",
  "El conocimiento será libre...",
];

/* =========================
   LÍNEAS DE INVESTIGACIÓN (resumen)
   misma taxonomía que About / Proyectos
========================= */
const LINEAS_PREVIEW = [
  { code: "INST", label: "Instrumentación científica abierta", icon: <ExperimentOutlined />, color: "#0B72B9" },
  { code: "GEO", label: "Inteligencia ambiental y geoespacial", icon: <GlobalOutlined />, color: "#1B5E20" },
  { code: "CIT", label: "Ciencia ciudadana y redes distribuidas", icon: <TeamOutlined />, color: "#4A148C" },
  { code: "BIO", label: "Bio-observación urbana", icon: <EnvironmentOutlined />, color: "#B71C1C" },
  { code: "COMP", label: "Computación científica abierta", icon: <CodeOutlined />, color: "#B8860B" },
];

/* =========================
   RECONOCIMIENTOS (tira resumida)
========================= */
const RECOGNITIONS_MINI = [
  { icon: <TrophyOutlined />, title: "Beca IMJU — Fortalecimiento a Colectivos", meta: "2025" },
];

/* =========================================================
   FONDO ESTELAR — WebGL (ogl)
   Misma implementación que ya tenías, con un ResizeObserver
   agregado para que el canvas siempre cubra el alto real del
   hero (importante ahora que el hero puede crecer en móvil).
========================================================= */
const defaultColors = [
  "#ffffff",
  "#e8f4ff",
  "#cce0ff",
  "#99c2ff",
  "#fff3cc",
];

const hexToRgb = (hex) => {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) {
    hex = hex.split("").map((c) => c + c).join("");
  }
  const int = parseInt(hex, 16);
  const r = ((int >> 16) & 255) / 255;
  const g = ((int >> 8) & 255) / 255;
  const b = (int & 255) / 255;
  return [r, g, b];
};

const vertex = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;
  uniform float uSizeRandomness;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * uSpread;

    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;

    mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.05, 0.15, random.x);
    mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.05, 0.15, random.w);
    mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.05, 0.15, random.z);

    vec4 mvPos = viewMatrix * mPos;
    if (uSizeRandomness == 0.0) {
      gl_PointSize = uBaseSize;
    } else {
      gl_PointSize = (uBaseSize * (1.0 + uSizeRandomness * (random.x - 0.5))) / length(mvPos.xyz);
    }
    gl_Position = projectionMatrix * mvPos;
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uAlphaParticles;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord.xy;
    float d = length(uv - vec2(0.5));

    if (d > 0.5) {
      discard;
    }

    float brightness = smoothstep(0.5, 0.0, d);
    float twinkle = 0.7 + 0.3 * sin(uTime * 1.5 + vRandom.y * 6.28);

    gl_FragColor = vec4(vColor, brightness * twinkle * uAlphaParticles);
  }
`;

const StarField = ({
  particleCount = 900,
  particleSpread = 15,
  speed = 0.25,
  particleColors = defaultColors,
  moveParticlesOnHover = true,
  particleHoverFactor = 1.2,
  alphaParticles = true,
  particleBaseSize = 280,
  sizeRandomness = 2,
  cameraDistance = 35,
  disableRotation = false,
}) => {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ depth: false, alpha: true });
    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, { fov: 25 });
    camera.position.set(0, 0, cameraDistance);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.perspective({ aspect: gl.canvas.width / gl.canvas.height });
    };
    window.addEventListener("resize", resize, false);
    window.addEventListener("load", resize, false);
    resize();

    // El hero ahora puede crecer en alto para no recortar el logo en
    // pantallas chicas; el ResizeObserver mantiene el canvas del fondo
    // sincronizado con el alto real del contenedor, no solo con el resize
    // de la ventana.
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => resize());
      ro.observe(container);
    }

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseRef.current = { x, y };
    };
    if (moveParticlesOnHover) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    const count = particleCount;
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 4);
    const colors = new Float32Array(count * 3);
    const palette = particleColors && particleColors.length > 0 ? particleColors : defaultColors;

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      const r = Math.cbrt(Math.random()) * 1.8;
      const sinPhi = Math.sin(phi);
      const x = r * sinPhi * Math.cos(theta);
      const y = r * sinPhi * Math.sin(theta);
      const z = r * Math.cos(phi) * 0.8;

      positions.set([x, y, z], i * 3);
      randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);

      const col = hexToRgb(palette[Math.floor(Math.random() * palette.length)]);
      colors.set(col, i * 3);
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
      color: { size: 3, data: colors },
    });

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uSpread: { value: particleSpread },
        uBaseSize: { value: particleBaseSize },
        uSizeRandomness: { value: sizeRandomness },
        uAlphaParticles: { value: alphaParticles ? 1 : 0 },
      },
      transparent: true,
      depthTest: false,
    });

    const particles = new Mesh(gl, { mode: gl.POINTS, geometry, program });

    let animationFrameId;
    let lastTime = performance.now();
    let elapsed = 0;

    const update = (t) => {
      animationFrameId = requestAnimationFrame(update);
      const delta = t - lastTime;
      lastTime = t;
      elapsed += delta * speed;
      program.uniforms.uTime.value = elapsed * 0.001;

      if (moveParticlesOnHover) {
        particles.position.x = -mouseRef.current.x * particleHoverFactor;
        particles.position.y = -mouseRef.current.y * particleHoverFactor;
      } else {
        particles.position.x = 0;
        particles.position.y = 0;
      }

      if (!disableRotation) {
        particles.rotation.y = elapsed * 0.00015;
        particles.rotation.x = elapsed * 0.0001;
        particles.rotation.z = elapsed * 0.00005;
      }

      renderer.render({ scene: particles, camera });
    };
    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", resize);
      if (ro) ro.disconnect();
      if (moveParticlesOnHover) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
      if (container.contains(gl.canvas)) {
        container.removeChild(gl.canvas);
      }
    };
  }, [
    particleCount,
    particleSpread,
    speed,
    moveParticlesOnHover,
    particleHoverFactor,
    alphaParticles,
    particleBaseSize,
    sizeRandomness,
    cameraDistance,
    disableRotation,
  ]);

  return (
    <div
      ref={containerRef}
      className="particles-container"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
};

/* =========================================================
   EFECTO DE ESCRITURA EN LOOP
========================================================= */
const TypewriterLoop = ({ phrases, typingSpeed = 65, deletingSpeed = 35, pause = 1700 }) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(reduceMotion ? phrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const current = phrases[index % phrases.length];

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return undefined;
    }

    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, phrases, typingSpeed, deletingSpeed, pause, reduceMotion]);

  const text = reduceMotion ? phrases[0] : phrases[index % phrases.length].slice(0, subIndex);

  return (
    <span className="typewriter">
      {text}
      <span className="typewriter__cursor" aria-hidden="true" />
    </span>
  );
};

/* =========================================================
   HERO — sección de bienvenida a pantalla completa
========================================================= */
const Hero = ({ onScrollNext }) => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="hero-section"
      style={{ minHeight: `calc(100dvh - ${NAVBAR_HEIGHT}px)` }}
    >
      <StarField />
      <div className="hero-vignette" aria-hidden="true" />

      <motion.div
        className="hero-content"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >

        <div className="hero-brand">
          <img src={logo} alt="Singularity" className="hero-logo" />
          <img src={letras} alt="Singularity" className="hero-wordmark" />
        </div>

        <div className="hero-message">
          <h1 className="hero-tagline" style={{ color: '#0084ff' }}>
            <TypewriterLoop phrases={TAGLINES} />
          </h1>

          <p className="hero-subtitle">
            Ciencia abierta. Construimos herramientas
            libres para observar, medir y entender nuestro entorno,
            sin barreras propietarias.
          </p>
        </div>

        <div className="hero-actions">
          <a
            href={JOIN_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-primary--hero"
          >
            <UserAddOutlined />
            Únete al colectivo
          </a>
          <button type="button" className="btn-ghost btn-ghost--hero" onClick={() => navigate("/about")}>
            Conócenos
            <ArrowRightOutlined />
          </button>
        </div>
      </motion.div>

      <button
        type="button"
        className="scroll-indicator"
        onClick={onScrollNext}
        aria-label="Bajar a la siguiente sección"
      >
        <span className="scroll-indicator__mouse">
          <span className="scroll-indicator__wheel" />
        </span>
        <DownOutlined className="scroll-indicator__chevron" />
      </button>
    </section>
  );
};

/* =========================================================
   FONDO BLUEPRINT (secciones claras, mismo lenguaje del sitio)
========================================================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-vignette" />
  </div>
);

/* =========================================================
   PÁGINA HOME
========================================================= */
const Home = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const nextSectionRef = useRef(null);

  const handleNavigate = (key) => navigate(`/${key === "home" ? "" : key}`);
  const scrollToNext = () => nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay },
  });

  const featuredProjects = (proyectos || []).filter((p) => p.active).slice(0, 3);

  return (
    <Layout className="home-page" style={{ minHeight: "100dvh" }}>
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="home"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="home-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <Hero onScrollNext={scrollToNext} />

        <div className="home-rest" ref={nextSectionRef}>
          <LabBackdrop />

          <main className="home-main">
            {/* ===================== QUIÉNES SOMOS ===================== */}
            <motion.section className="intro-section" {...fadeUp(0)}>
              <span className="section-label">Quiénes somos</span>
              <h2 className="intro-title">Ciencia abierta</h2>
              <p className="intro-text">
                Somos un colectivo de investigación científica abierta,
                parte del movimiento global DIYbio y la red DIYbiosphere.
                Desde 2023 construimos herramientas libres para que
                cualquier ciudadano o investigador pueda observar, medir y
                entender su entorno.
              </p>

              <div className="intro-metrics">
                <div className="metric-badge">
                  <span className="metric-val">Feb 2023</span>
                  <span className="metric-lbl">Fundado</span>
                </div>
                <div className="metric-badge">
                  <span className="metric-val">León, Guanajuato</span>
                  <span className="metric-lbl">Sede</span>
                </div>
                <div className="metric-badge">
                  <span className="metric-val">Ciencia abierta</span>
                  <span className="metric-lbl">Enfoque</span>
                </div>
              </div>

              <div className="intro-actions">
                <button type="button" className="btn-secondary" onClick={() => navigate("/about")}>
                  Conócenos a fondo
                  <ArrowRightOutlined />
                </button>
              </div>
            </motion.section>

            {/* ===================== LÍNEAS DE INVESTIGACIÓN ===================== */}
            <motion.section className="lines-section" {...fadeUp(0.05)}>
              <span className="section-label">Líneas de investigación</span>
              <h3 className="lines-title">
                Infraestructura científica abierta para observación ambiental
                y biológica urbana.
              </h3>

              <div className="lines-row">
                {LINEAS_PREVIEW.map((l, i) => (
                  <motion.div
                    key={l.code}
                    className="line-chip"
                    style={{ "--accent": l.color }}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.4, delay: reduceMotion ? 0 : i * 0.06 }}
                  >
                    <span className="line-chip__icon">{l.icon}</span>
                    <span className="line-chip__code">[{l.code}]</span>
                    <span className="line-chip__label">{l.label}</span>
                  </motion.div>
                ))}
              </div>

              <button type="button" className="text-link" onClick={() => navigate("/about")}>
                Explora nuestras líneas <ArrowRightOutlined />
              </button>
            </motion.section>

            {/* ===================== PROYECTOS EN MARCHA ===================== */}
            {featuredProjects.length > 0 && (
              <motion.section className="projects-section" {...fadeUp(0)}>
                <span className="section-label">Proyectos principales</span>

                <div className="mini-projects-grid">
                  {featuredProjects.map((p, i) => (
                    <motion.div
                      key={p.id ?? p.nombre}
                      className="mini-project-card"
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.45, delay: reduceMotion ? 0 : i * 0.07 }}
                    >
                      <span className="card-corner card-corner--tl" />
                      <span className="card-corner card-corner--br" />
                      <h4>{p.nombre}</h4>
                      <p>{p.descripcion}</p>
                      <div className="mini-project-card__meta">
                        <UserOutlined /> {p.coordinador || "Equipo Singularity"}
                      </div>
                      {p.web && (
                        <a href={p.web} target="_blank" rel="noopener noreferrer" className="mini-project-card__link">
                          Explorar <ArrowRightOutlined />
                        </a>
                      )}
                    </motion.div>
                  ))}
                </div>

                <button type="button" className="text-link" onClick={() => navigate("/projects")}>
                  Ver todos los proyectos <ArrowRightOutlined />
                </button>
              </motion.section>
            )}

            {/* ===================== RECONOCIMIENTOS ===================== */}
            <motion.section className="recognitions-section" {...fadeUp(0)}>
              <span className="section-label">Financiamiento</span>
              <div className="recognitions-strip">
                {RECOGNITIONS_MINI.map((r) => (
                  <div key={r.title} className="recognition-pill">
                    <span className="recognition-pill__icon">{r.icon}</span>
                    <div>
                      <span className="recognition-pill__title">{r.title}</span>
                      <span className="recognition-pill__meta">{r.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </main>

          {/* ===================== CTA FINAL — ÚNETE ===================== */}
          <motion.div className="final-cta" {...fadeUp(0)}>
            <div className="final-cta__inner">
              <span className="final-cta__eyebrow">Súmate como explorador</span>
              <h3>¿Quieres explorar con nosotros?</h3>
              <p>
                No buscamos investigadores, buscamos exploradores. Si te
                interesa la ciencia abierta y quieres sumarte a una línea de
                investigación en curso, regístrate y nos pondremos en
                contacto contigo.
              </p>
              <div className="final-cta__actions">
                <a
                  href={JOIN_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <UserAddOutlined />
                  Llenar formulario
                </a>
                <button type="button" className="btn-ghost" onClick={() => navigate("/contact")}>
                  Contáctanos
                  <ArrowRightOutlined />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .home-page {
          --bg: #F8FAFA;
          --surface: #FFFFFF;
          --surface-alt: #F1F4F4;
          --line: rgba(14,20,23,0.11);
          --ink: #0E1417;
          --ink-dim: #5C6B70;
          --accent: #0B72B9;
          --dark: #0E1417;
          --dark-ink: #EBF0F2;
          background: var(--bg);
          color: var(--ink);
          font-family: 'IBM Plex Sans', -apple-system, sans-serif;
          overflow-x: hidden;
        }

        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          overflow-x: hidden;
        }
        .home-shell { position: relative; width: 100%; overflow-x: hidden; }

        /* ================= HERO ================= */
        .hero-section {
          position: relative; min-height: 420px;
          background: #06060a; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
          width: 100%;
          padding: 32px 0;
          box-sizing: border-box;
        }
        .hero-vignette {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse at 50% 40%, rgba(6,6,10,0) 0%, rgba(6,6,10,0.55) 75%, rgba(6,6,10,0.85) 100%);
        }
        .hero-content {
          position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center;
          text-align: center; gap: clamp(8px, 1.6vw, 14px); padding: 24px; max-width: 680px;
          width: 100%;
          box-sizing: border-box;
        }
        .hero-brand {
          display: flex; flex-direction: column; align-items: center;
        }
        .hero-message {
          display: flex; flex-direction: column; align-items: center;
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.04em;
          color: #cfe4ff; border: 1px solid rgba(255,255,255,0.18);
          background: rgba(255,255,255,0.05); padding: 6px 16px; border-radius: 999px;
          margin-bottom: 6px;
        }
        .hero-logo {
          width: clamp(150px, 34vw, 260px);
          height: auto;
          margin-bottom: clamp(20px, 5vw, 50px);
          filter: drop-shadow(0 0 24px rgba(153,194,255,0.25));
        }
        .hero-wordmark {
          height: clamp(34px, 8vw, 70px);
          width: auto;
          opacity: 0.92;
          margin-top: -6px;
          margin-bottom: clamp(10px, 2.5vw, 20px);
        }
        .hero-tagline {
          margin: 0 0 clamp(6px, 1.5vw, 12px); min-height: 1.3em;
          font-family: 'IBM Plex Mono', monospace; font-weight: 500;
          font-size: clamp(16px, 4vw, 24px); letter-spacing: 0.01em;
          line-height: 1.4;
          max-width: min(600px, 88vw);
        }
        .typewriter__cursor {
          display: inline-block; width: 2px; height: 1em; margin-left: 3px;
          background: var(--accent-glow, #99c2ff); vertical-align: -0.15em;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .hero-subtitle {
          margin: clamp(4px, 1vw, 8px) 0 clamp(6px, 2vw, 10px);
          font-size: clamp(13.5px, 3.6vw, 19px);
          line-height: 1.65;
          color: rgba(235,240,242,0.68);
          max-width: min(600px, 90vw);
        }
        .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 14px; }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px; text-decoration: none; border: none; cursor: pointer;
          background: var(--dark); color: var(--dark-ink);
          padding: 11px 22px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; transition: background 0.2s ease, transform 0.2s ease;
        }
        .btn-primary:hover { background: #000; transform: translateY(-1px); }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 8px; text-decoration: none; cursor: pointer;
          background: transparent; color: #e8f4ff; border: 1px solid rgba(255,255,255,0.28);
          padding: 10px 20px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .btn-ghost:hover { border-color: rgba(255,255,255,0.6); transform: translateY(-1px); }
        /* Variantes usadas solo dentro del hero: mismo look, tamaño fluido */
        .btn-primary--hero, .btn-ghost--hero {
          font-size: clamp(13px, 3.2vw, 17px);
          padding: clamp(10px, 2.2vw, 12px) clamp(18px, 4vw, 24px);
          margin-top: 10px;
        }
        .btn-secondary {
          display: inline-flex; align-items: center; gap: 8px; cursor: pointer;
          background: var(--surface); color: var(--ink); border: 1px solid var(--line);
          padding: 10px 20px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .btn-secondary:hover { border-color: var(--ink); transform: translateY(-1px); }

        .scroll-indicator {
          position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%);
          z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 8px;
          background: none; border: none; cursor: pointer; color: rgba(255,255,255,0.7);
          transition: color 0.2s ease;
        }
        .scroll-indicator:hover { color: #fff; }
        .scroll-indicator__mouse {
          width: 24px; height: 38px; border: 2px solid currentColor; border-radius: 14px;
          display: flex; justify-content: center; padding-top: 6px;
        }
        .scroll-indicator__wheel {
          width: 3px; height: 7px; background: currentColor; border-radius: 2px;
          animation: scrollWheel 1.6s infinite;
        }
        @keyframes scrollWheel {
          0% { opacity: 1; transform: translateY(0); }
          70% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 0; transform: translateY(12px); }
        }
        .scroll-indicator__chevron { font-size: 11px; animation: chevronBounce 1.6s infinite; }
        @keyframes chevronBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .scroll-indicator__wheel, .scroll-indicator__chevron, .typewriter__cursor { animation: none !important; }
        }

        /* ================= FONDO CLARO (resto de la página) ================= */
        .home-rest { position: relative; overflow-x: hidden; }
        .lab-backdrop { position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: var(--bg); }
        .lab-texture { width: 100%; height: 100%; opacity: 0.05; }
        .lab-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(14,20,23,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,20,23,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(circle at 50% 0%, black, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at 50% 0%, black, transparent 80%);
        }
        .lab-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% -10%, rgba(11,114,185,0.05), transparent 65%); }

        .home-main {
          position: relative; z-index: 1; width: 100%; max-width: 1000px; margin: 0 auto;
          padding: 72px 20px 0; display: flex; flex-direction: column; gap: 64px;
          box-sizing: border-box;
        }

        .section-label {
          display: block; text-align: left; font-size: 11.5px; font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; color: var(--ink-dim); font-family: 'IBM Plex Mono', monospace; margin-bottom: 14px;
        }

        /* ================= QUIÉNES SOMOS ================= */
        .intro-section { text-align: left; max-width: 680px; }
        .intro-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(30px, 4.5vw, 46px); line-height: 1.05; margin: 0 0 14px; letter-spacing: 0.01em;
          color: var(--ink);
        }
        .intro-text { margin: 0 0 22px; font-size: 15px; line-height: 1.75; color: var(--ink-dim); }
        .intro-metrics { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 24px; }
        .metric-badge {
          display: flex; flex-direction: column; gap: 2px;
          background: var(--surface); border: 1px solid var(--line);
          padding: 8px 16px; border-radius: 6px;
        }
        .metric-val { font-family: 'IBM Plex Mono', monospace; font-size: 13.5px; font-weight: 600; color: var(--ink); }
        .metric-lbl { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.08em; color: var(--ink-dim); text-transform: uppercase; }
        .intro-actions { display: flex; }

        /* ================= LÍNEAS ================= */
        .lines-section { text-align: left; }
        .lines-title {
          margin: 0 0 22px; font-size: clamp(17px, 2.2vw, 21px); font-weight: 600; line-height: 1.5;
          color: var(--ink); max-width: 620px;
        }
        .lines-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
        .line-chip {
          display: flex; align-items: center; gap: 8px; background: var(--surface);
          border: 1px solid var(--line); border-radius: 999px; padding: 8px 16px 8px 10px;
        }
        .line-chip__icon {
          width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent); font-size: 11px;
        }
        .line-chip__code { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; color: var(--accent); }
        .line-chip__label { font-size: 12.5px; color: var(--ink); }
        .text-link {
          display: inline-flex; align-items: center; gap: 6px; background: none; border: none; cursor: pointer;
          font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; color: var(--ink);
          padding: 0; transition: color 0.2s ease, gap 0.2s ease;
        }
        .text-link:hover { color: var(--accent); gap: 10px; }

        /* ================= PROYECTOS ================= */
        .projects-section { text-align: left; }
        .mini-projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-bottom: 18px; }
        .mini-project-card {
          position: relative; background: var(--surface); border: 1px solid var(--line); border-radius: 10px;
          padding: 18px; transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .mini-project-card:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(14,20,23,0.08); }
        .card-corner { position: absolute; width: 9px; height: 9px; border: 1.5px solid var(--accent); opacity: 0; transition: opacity 0.25s ease; }
        .card-corner--tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .card-corner--br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
        .mini-project-card:hover .card-corner { opacity: 1; }
        .mini-project-card h4 { margin: 0 0 6px; font-size: 15px; font-weight: 700; color: var(--ink); }
        .mini-project-card p {
          margin: 0 0 12px; font-size: 12.5px; line-height: 1.6; color: var(--ink-dim);
          display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
        }
        .mini-project-card__meta {
          display: flex; align-items: center; gap: 6px; font-family: 'IBM Plex Mono', monospace;
          font-size: 11px; color: var(--ink-dim); margin-bottom: 10px;
        }
        .mini-project-card__link {
          display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; font-weight: 600; color: var(--accent);
        }

        /* ================= RECONOCIMIENTOS ================= */
        .recognitions-section { text-align: left; }
        .recognitions-strip { display: flex; flex-wrap: wrap; gap: 12px; }
        .recognition-pill {
          display: flex; align-items: center; gap: 12px; background: var(--surface);
          border: 1px solid var(--line); border-radius: 10px; padding: 12px 18px;
        }
        .recognition-pill__icon {
          width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0;
          background: var(--surface-alt); color: var(--accent); display: flex; align-items: center; justify-content: center;
          font-size: 14px;
        }
        .recognition-pill__title { display: block; font-size: 12.5px; font-weight: 700; color: var(--ink); }
        .recognition-pill__meta { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; color: var(--ink-dim); }

        /* ================= CTA FINAL ================= */
        .final-cta {
          position: relative; z-index: 1; background: var(--dark); margin-top: 72px;
          width: 100%;
        }
        .final-cta__inner { max-width: 1000px; margin: 0 auto; padding: 56px 20px; text-align: left; box-sizing: border-box; }
        .final-cta__eyebrow {
          display: inline-block; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase; color: #99c2ff; margin-bottom: 12px;
        }
        .final-cta__inner h3 { margin: 0 0 12px; font-size: clamp(22px, 3vw, 30px); font-weight: 700; color: var(--dark-ink); }
        .final-cta__inner p { margin: 0 0 26px; font-size: 14.5px; line-height: 1.7; color: rgba(235,240,242,0.72); max-width: 640px; }
        .final-cta__actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .final-cta .btn-ghost { color: var(--dark-ink); border-color: rgba(255,255,255,0.28); }
        .final-cta .btn-primary { background: var(--dark-ink); color: var(--dark); }
        .final-cta .btn-primary:hover { background: #fff; }

        /* ================= RESPONSIVE — TABLET (≤1024px) ================= */
        @media (max-width: 1024px) {
          .home-main { padding: 64px 24px 0; gap: 56px; }
          .hero-content { max-width: 560px; }
        }

        /* ================= RESPONSIVE — MÓVIL (≤768px) ================= */
        @media (max-width: 768px) {
          .home-main { gap: 52px; padding-top: 56px; }
        }

        /* ================= RESPONSIVE — MÓVIL CHICO (≤640px) ================= */
        @media (max-width: 640px) {
          .hero-content { gap: 28px; padding: 32px 20px; }
          .hero-brand { gap: 0; }
          .hero-message { gap: 8px; }
          .hero-actions { flex-direction: column; width: 100%; margin-top: 4px; gap: 10px; }
          .hero-actions .btn-primary, .hero-actions .btn-ghost { width: 100%; justify-content: center; }
          .home-main { padding: 48px 16px 0; gap: 44px; }
          .intro-metrics { gap: 8px; }
          .card-corner { display: none; }
          .final-cta__actions { flex-direction: column; }
          .final-cta .btn-primary, .final-cta .btn-ghost { width: 100%; justify-content: center; }
        }

        /* ================= RESPONSIVE — PANTALLAS BAJAS (celular en horizontal, notebooks chicas) ================= */
        @media (max-height: 560px) {
          .hero-section { padding: 20px 0; align-items: center; }
          .hero-content { justify-content: center; gap: 8px; padding: 16px 20px; }
          .hero-logo { margin-bottom: 10px; }
          .hero-wordmark { margin-bottom: 6px; }
          .hero-tagline { min-height: 0; }
          .hero-actions { margin-top: 6px; }
          .scroll-indicator { display: none; }
        }
      `}</style>
    </Layout>
  );
};

export default Home;