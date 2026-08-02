import React from "react";
import { Layout } from "antd";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import SvgComponent from "../assets/textura.jsx";
import allies from "../data/aliados.json";

/* =========================
   CLASIFICACIÓN POR CATEGORÍA
   Cada categoría tiene un código tipo "etiqueta de laboratorio"
   y un color que se usa como acento en toda la tarjeta.
========================= */
const CATEGORY_STYLES = {
  educacion: { code: "EDU", label: "Institución educativa", color: "#049073" },
  gobierno: { code: "GOB", label: "Gobierno / institución pública", color: "#0B72B9" },
  ong: { code: "ONG", label: "Organización civil", color: "#B36B00" },
  empresa: { code: "CORP", label: "Empresa privada", color: "#7C3AED" },
  tecnologia: { code: "TECH", label: "Comunidad tecnológica", color: "#C2410C" },
};

// Proporción real de los logos (ancho / alto)
const LOGO_RATIO = 2948 / 1000;

const getInitials = (name) =>
  name
    .split(" ")
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/* =========================
   FONDO — "sala blanca de laboratorio"
   Textura existente + grilla tipo blueprint + barrido de escáner
========================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-scanline" />
    <div className="lab-vignette" />
  </div>
);

/* =========================
   TARJETA DE ALIADO — "placa de muestra"
========================= */
const AllyCard = ({ ally, index, reduceMotion }) => {
  const cat = CATEGORY_STYLES[ally.category] || {
    code: "ALY",
    label: "Aliado",
    color: "#5C6B70",
  };

  return (
    <motion.div
      className="ally-card"
      style={{ "--cat-color": cat.color }}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.42),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <span className="ally-card__bracket ally-card__bracket--tl" />
      <span className="ally-card__bracket ally-card__bracket--tr" />
      <span className="ally-card__bracket ally-card__bracket--bl" />
      <span className="ally-card__bracket ally-card__bracket--br" />

      {/* PLACA / MUESTRA */}
      <div
        className="ally-card__specimen"
        style={{ aspectRatio: ally.logo ? LOGO_RATIO : "3 / 1" }}
      >
        {ally.logo ? (
          <img src={ally.logo} alt={`Logo de ${ally.name}`} loading="lazy" />
        ) : (
          <div className="ally-card__monogram">{getInitials(ally.name)}</div>
        )}
        <span className="ally-card__scan" />
      </div>

      {/* CONTENIDO */}
      <div className="ally-card__body">
        <div className="ally-card__tag">
          <span className="ally-card__code">[{cat.code}]</span>
          <span className="ally-card__label">{cat.label}</span>
        </div>

        <h3 className="ally-card__name">{ally.name}</h3>
        <p className="ally-card__desc">{ally.description}</p>

        <a
          href={ally.website}
          target="_blank"
          rel="noopener noreferrer"
          className="ally-card__link"
        >
          <span>Ir al sitio</span>
          <span className="ally-card__arrow">→</span>
        </a>
      </div>
    </motion.div>
  );
};

/* =========================
   PÁGINA DE ALIADOS
========================= */
const Allies = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const handleNavigate = (key) => navigate(`/${key}`);
  const total = allies.length;

  return (
    <Layout className="aliados-page" style={{ minHeight: "100dvh" }}>
      <LabBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="allies"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="aliados-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <main className="aliados-main">
          {/* HERO */}
          <motion.div
            className="aliados-hero"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="aliados-eyebrow">
              <span className="aliados-dot" />
              Red de colaboración
            </span>

            <div className="aliados-title-wrap">
              <h1 className="aliados-title">Aliados</h1>
              <span className="aliados-title__bar" />
            </div>

            <p className="aliados-subtitle">
              Instituciones, organizaciones y empresas que hacen posible
              nuestros talleres y proyectos, aportando espacio, conocimiento
              y recursos.
            </p>

            {total > 0 && (
              <div className="aliados-counter">
                <span className="aliados-counter__num">
                  {String(total).padStart(2, "0")}
                </span>
                <span className="aliados-counter__label">
                  entidades registradas
                </span>
              </div>
            )}
          </motion.div>

          {/* GRID */}
          {allies.length > 0 ? (
            <div className="allies-grid">
              {allies.map((ally, i) => (
                <AllyCard
                  key={ally.name}
                  ally={ally}
                  index={i}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          ) : (
            <p className="aliados-empty">Aún no hay aliados registrados.</p>
          )}

          {/* CTA */}
          <motion.div
            className="aliados-cta"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0.2 : 0.5 }}
          >
            <span className="aliados-cta__bracket aliados-cta__bracket--tl" />
            <span className="aliados-cta__bracket aliados-cta__bracket--br" />

            <p className="aliados-cta__prompt">
              &gt; ¿tu organización quiere sumarse?
              <span className="aliados-cursor">_</span>
            </p>
            <p className="aliados-cta__desc">
              Buscamos aliados que compartan nuestro interés en ciencia,
              tecnología y educación ambiental.
            </p>
            <button className="aliados-cta__btn" onClick={() => navigate("/contact")}>
              Contáctanos
            </button>
          </motion.div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .aliados-page {
          --bg: #F6F9F9;
          --surface: #FFFFFF;
          --surface-alt: #F0F4F3;
          --line: rgba(11,17,20,0.10);
          --ink: #0E1417;
          --ink-dim: #5C6B70;
          --bio: #049073;
          --signal: #0B72B9;
          --dark: #0B1116;
          --dark-ink: #E9F2EF;
          background: var(--bg);
          color: var(--ink);
          font-family: 'IBM Plex Sans', -apple-system, sans-serif;
        }

        /* ---------- FONDO ---------- */
        .lab-backdrop { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: var(--bg); }
        .lab-texture { width: 100vw; height: 100dvh; opacity: 0.06; }
        .lab-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(4,144,115,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(4,144,115,0.08) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(circle at 50% 0%, black, transparent 75%);
          -webkit-mask-image: radial-gradient(circle at 50% 0%, black, transparent 75%);
        }
        .lab-scanline {
          position: absolute; left: 0; right: 0; top: -90px; height: 90px;
          background: linear-gradient(to bottom, transparent, rgba(4,144,115,0.10), transparent);
          animation: labScan 12s linear infinite;
          will-change: transform;
        }
        @keyframes labScan { 0% { transform: translateY(0); } 100% { transform: translateY(calc(100dvh + 90px)); } }
        .lab-vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% -10%, rgba(11,114,185,0.07), transparent 60%); }

        /* ---------- SHELL ---------- */
        .aliados-shell { position: relative; z-index: 1; min-height: 100dvh; display: flex; flex-direction: column; }
        .aliados-main { flex: 1; width: 100%; max-width: 1140px; margin: 0 auto; padding: 64px 20px 88px; }

        /* ---------- HERO ---------- */
        .aliados-hero { display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; max-width: 640px; margin: 0 auto 56px; }
        .aliados-eyebrow {
          display: inline-flex; align-items: center; gap: 9px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--bio); border: 1px solid rgba(4,144,115,0.32); background: rgba(4,144,115,0.07);
          padding: 6px 14px; border-radius: 999px;
        }
        .aliados-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--bio); box-shadow: 0 0 8px rgba(4,144,115,0.6); animation: labPulse 2.4s ease-in-out infinite; }
        @keyframes labPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .aliados-title-wrap { display: flex; flex-direction: column; align-items: center; }
        .aliados-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(48px, 9vw, 104px); line-height: 0.9; margin: 0; letter-spacing: 0.01em;
          background: linear-gradient(180deg, var(--ink), #3B4A50 160%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .aliados-title__bar { width: 64px; height: 3px; margin-top: 16px; border-radius: 2px; background: linear-gradient(90deg, var(--bio), var(--signal)); }
        .aliados-subtitle { margin: 0; font-size: 15.5px; line-height: 1.75; color: var(--ink-dim); max-width: 520px; }
        .aliados-counter {
          display: flex; align-items: baseline; gap: 10px; margin-top: 4px;
          font-family: 'IBM Plex Mono', monospace; border: 1px solid var(--line); background: var(--surface);
          box-shadow: 0 1px 2px rgba(11,17,20,0.04);
          padding: 10px 18px; border-radius: 10px;
        }
        .aliados-counter__num { font-size: 22px; font-weight: 600; color: var(--bio); font-variant-numeric: tabular-nums; }
        .aliados-counter__label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-dim); }

        /* ---------- GRID ---------- */
        .allies-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(272px, 1fr)); gap: 22px; }
        .aliados-empty { text-align: center; color: var(--ink-dim); font-family: 'IBM Plex Mono', monospace; font-size: 13px; }

        /* ---------- TARJETA ---------- */
        .ally-card {
          position: relative; display: flex; flex-direction: column;
          background: var(--surface); border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
          box-shadow: 0 1px 2px rgba(11,17,20,0.03), 0 1px 1px rgba(11,17,20,0.02);
          transition: transform 0.35s cubic-bezier(.16,1,.3,1), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .ally-card:hover, .ally-card:focus-within {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--cat-color) 45%, var(--line));
          box-shadow: 0 20px 40px rgba(11,17,20,0.10), 0 0 0 1px color-mix(in srgb, var(--cat-color) 28%, transparent);
        }

        .ally-card__bracket { position: absolute; width: 16px; height: 16px; border: 2px solid var(--cat-color); opacity: 0; transition: opacity 0.3s ease, transform 0.3s ease; z-index: 2; }
        .ally-card__bracket--tl { top: 8px; left: 8px; border-right: none; border-bottom: none; transform: translate(4px, 4px); }
        .ally-card__bracket--tr { top: 8px; right: 8px; border-left: none; border-bottom: none; transform: translate(-4px, 4px); }
        .ally-card__bracket--bl { bottom: 8px; left: 8px; border-right: none; border-top: none; transform: translate(4px, -4px); }
        .ally-card__bracket--br { bottom: 8px; right: 8px; border-left: none; border-top: none; transform: translate(-4px, -4px); }
        .ally-card:hover .ally-card__bracket, .ally-card:focus-within .ally-card__bracket { opacity: 1; transform: translate(0,0); }

        .ally-card__specimen {
          position: relative; width: 100%; overflow: hidden;
          background-color: var(--surface-alt);
          background-image:
            repeating-linear-gradient(0deg, rgba(11,17,20,0.045) 0px, rgba(11,17,20,0.045) 1px, transparent 1px, transparent 24px),
            repeating-linear-gradient(90deg, rgba(11,17,20,0.045) 0px, rgba(11,17,20,0.045) 1px, transparent 1px, transparent 24px);
          border-bottom: 1px solid var(--line);
          display: flex; align-items: center; justify-content: center;
        }
        .ally-card__specimen img { width: 100%; height: 100%; object-fit: cover; padding: 0px; }
        .ally-card__scan {
          position: absolute; top: 0; bottom: 0; width: 40%;
          background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--cat-color) 35%, transparent), transparent);
          transform: translateX(-150%); transition: transform 0.7s ease;
        }
        .ally-card:hover .ally-card__scan { transform: translateX(320%); }
        .ally-card__monogram {
          width: 56px; height: 56px; border-radius: 8px; background: var(--dark); color: var(--dark-ink);
          display: flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 18px;
        }

        .ally-card__body { display: flex; flex-direction: column; gap: 12px; padding: 20px 20px 22px; flex: 1; }
        .ally-card__tag { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .ally-card__code { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; color: var(--cat-color); }
        .ally-card__label { font-size: 11px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-dim); }
        .ally-card__name { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.3; color: var(--ink); }
        .ally-card__desc { margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--ink-dim); flex: 1; }
        .ally-card__link {
          display: inline-flex; align-items: center; gap: 6px; margin-top: auto; padding-top: 10px;
          border-top: 1px dashed var(--line);
          font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; color: var(--ink); text-decoration: none;
          transition: color 0.25s ease;
        }
        .ally-card__link:hover, .ally-card__link:focus-visible { color: var(--cat-color); }
        .ally-card__arrow { transition: transform 0.25s ease; }
        .ally-card__link:hover .ally-card__arrow { transform: translateX(3px); }

        /* ---------- CTA (único panel oscuro — la "consola" de la sala blanca) ---------- */
        .aliados-cta {
          position: relative; margin-top: 64px; padding: 36px 28px; text-align: center;
          background: var(--dark); color: var(--dark-ink);
          border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; overflow: hidden;
          box-shadow: 0 24px 48px rgba(11,17,20,0.16);
        }
        .aliados-cta__bracket { position: absolute; width: 22px; height: 22px; border: 2px solid var(--bio); opacity: 0.7; }
        .aliados-cta__bracket--tl { top: 12px; left: 12px; border-right: none; border-bottom: none; }
        .aliados-cta__bracket--br { bottom: 12px; right: 12px; border-left: none; border-top: none; }
        .aliados-cta__prompt { font-family: 'IBM Plex Mono', monospace; font-size: 16px; color: var(--bio); margin: 0 0 8px; }
        .aliados-cursor { display: inline-block; width: 8px; margin-left: 2px; animation: labBlink 1.1s step-end infinite; }
        @keyframes labBlink { 50% { opacity: 0; } }
        .aliados-cta__desc { margin: 0 0 20px; font-size: 13.5px; color: rgba(233,242,239,0.68); }
        .aliados-cta__btn {
          font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 13px; letter-spacing: 0.03em; text-transform: uppercase;
          color: var(--dark); background: var(--bio); border: none; padding: 11px 26px; border-radius: 5px; cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .aliados-cta__btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(4,144,115,0.35); }

        /* ---------- ACCESIBILIDAD ---------- */
        .ally-card__link:focus-visible,
        .aliados-cta__btn:focus-visible {
          outline: 2px solid var(--bio); outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-scanline, .aliados-dot, .aliados-cursor { animation: none !important; }
          .ally-card, .ally-card__bracket, .ally-card__scan, .aliados-cta__btn { transition: none !important; }
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 640px) {
          .aliados-main { padding: 48px 16px 64px; }
          .aliados-hero { margin-bottom: 40px; gap: 14px; }
          .allies-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .aliados-cta { padding: 28px 18px; margin-top: 48px; }
          .ally-card__bracket { display: none; }
        }
      `}</style>
    </Layout>
  );
};

export default Allies;