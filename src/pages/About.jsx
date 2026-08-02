import React from "react";
import { Layout } from "antd";
import {
  TrophyOutlined,
  ExperimentOutlined,
  RocketOutlined,
  GlobalOutlined,
  ArrowRightOutlined,
  AimOutlined,
  EyeOutlined,
  CompassOutlined,
  TeamOutlined,
  UserAddOutlined,
  EnvironmentOutlined,
  CodeOutlined,
} from "@ant-design/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import SvgComponent from "../assets/textura.jsx";

/* =========================
   ENLACE DE REGISTRO
   (edita esta URL si no es la correcta)
========================= */
const JOIN_FORM_URL = "https://tally.so/r/VLV7eM";

/* =========================
   FUNDADORES
   EDITA los nombres/iniciales aquí
========================= */
const FOUNDERS = [
  { name: "César Delgado", role: "Co-Fundador", initials: "CD", link:"https://www.github.com/cessdel/" },
  { name: "Javier Gutiérrez", role: "Co-Fundador", initials: "JG", link:"https://www.github.com/replacedspace17/" },
];

/* =========================
   DATA GENERAL
========================= */
const STATS = [
  { label: "Fundado", value: "Feb 2023" },
  { label: "Sede", value: "León, Guanajuato" },
  { label: "Enfoque", value: "Ciencia abierta" },
];

const RECOGNITIONS = [
  {
    year: "2023",
    title: "InnovaTecNM",
    place: "León / Pátzcuaro, México",
    desc: "Dos proyectos desarrollados por el colectivo, ambos avanzaron a fase regional.",
    icon: <ExperimentOutlined />,
    color: "#0B72B9",
  },
  {
    year: "2023",
    title: "NASA Space Apps Challenge",
    place: "Querétaro, México",
    desc: 'Participación en el reto "Building the Space Biology Model Zoo".',
    icon: <RocketOutlined />,
    color: "#1B5E20",
  },
  {
    year: "2024",
    title: "InnovaTecNM",
    place: "León, México",
    desc: "Tres proyectos presentados, entre posgrado y licenciatura.",
    icon: <ExperimentOutlined />,
    color: "#B71C1C",
  },
  {
    year: "2024",
    title: "NASA Space Apps Challenge",
    place: "León, México",
    desc: 'Reto "Create an Orrery Web App that Displays Near-Earth Objects".',
    icon: <GlobalOutlined />,
    color: "#4A148C",
  },
];

/* =========================
   LÍNEAS DE INVESTIGACIÓN
   (misma taxonomía / códigos que la página de Proyectos)
========================= */
const LINEA_BASE = {
  title: "Infraestructura científica abierta para observación ambiental y biológica urbana",
  idea: "Construimos sistemas abiertos para observar, medir y analizar fenómenos ambientales y biológicos urbanos mediante sensores, datos distribuidos, análisis computacional y ciencia ciudadana.",
};

const SUBLINEAS = [
  {
    code: "INST",
    title: "Instrumentación científica abierta",
    desc: "Hardware y metodologías de acceso libre para la toma de datos en campo.",
    icon: <ExperimentOutlined />,
    color: "#0B72B9",
  },
  {
    code: "GEO",
    title: "Inteligencia ambiental y geoespacial",
    desc: "Análisis geoespacial y sensado remoto del entorno urbano.",
    icon: <GlobalOutlined />,
    color: "#1B5E20",
  },
  {
    code: "CIT",
    title: "Ciencia ciudadana y redes distribuidas",
    desc: "Colaboración comunitaria y redes abiertas de participación.",
    icon: <TeamOutlined />,
    color: "#4A148C",
  },
  {
    code: "BIO",
    title: "Bio-observación urbana",
    desc: "Biodiversidad y procesos biológicos en contextos urbanos.",
    icon: <EnvironmentOutlined />,
    color: "#B71C1C",
  },
  {
    code: "COMP",
    title: "Computación científica abierta",
    desc: "Software y herramientas libres para el análisis de datos.",
    icon: <CodeOutlined />,
    color: "#B8860B",
  },
];

/* =========================
   FONDO BLUEPRINT (mismo lenguaje visual que el resto del sitio)
========================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-vignette" />
  </div>
);

/* =========================
   ABOUT PAGE
========================= */
const About = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const handleNavigate = (key) => navigate(`/${key === "home" ? "" : key}`);

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay },
  });

  return (
    <Layout className="about-page" style={{ minHeight: "100dvh" }}>
      <LabBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="about"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="about-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <main className="about-main">
          {/* ===================== HERO ===================== */}
          <motion.div
            className="about-hero"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.55 }}
          >
            <div className="about-eyebrow">
              <CompassOutlined className="eyebrow-icon" />
              <span>singularity-mx / about</span>
            </div>
            <div className="about-title-wrap">
              <h1 className="about-title">Sobre Singularity</h1>
              <span className="about-title__bar" />
            </div>
            <p className="about-subtitle">
              Singularity es un colectivo de investigación científica abierta
              nacido en León, Guanajuato. Fundado en 2023, construimos herramientas libres para que cualquier
              ciudadano o investigador pueda observar, medir y entender su
              entorno sin barreras propietarias.
            </p>
            <div className="about-actions">
              <a
                href={JOIN_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <UserAddOutlined />
                Únete al colectivo
              </a>
            </div>
            <div className="about-metrics">
              {STATS.map((s) => (
                <div key={s.label} className="metric-badge">
                  <span className="metric-val">{s.value}</span>
                  <span className="metric-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ===================== FUNDADORES ===================== */}
          <motion.section className="about-section" {...fadeUp(0.05)}>
            
            <span className="section-label">Fundadores</span>
            <div className="founders-row">
              {FOUNDERS.map((f, i) => (
                <React.Fragment key={f.name}>
                  <div className="founder-card" onClick={() => window.open(f.link, '_blank')}>
                    <div className="founder-avatar">{f.initials}</div>
                    <div className="founder-info">
                      <h4>{f.name}</h4>
                      <span className="founder-role">{f.role}</span>
                    </div>
                  </div>
                  {i === 0 && <span className="founders-joiner">&amp;</span>}
                </React.Fragment>
              ))}
            </div>
          </motion.section>

          {/* ===================== LÍNEAS DE INVESTIGACIÓN ===================== */}
          <motion.section className="about-section lineas-section" {...fadeUp(0.05)}>
            <span className="section-label">Líneas de investigación</span>

            <div className="linea-base-card">
              <span className="linea-base-tag">LÍNEA BASE</span>
              <h3>{LINEA_BASE.title}</h3>
              <p>{LINEA_BASE.idea}</p>
            </div>

            <div className="lineas-connector" aria-hidden="true" />

            <div className="sublineas-grid">
              {SUBLINEAS.map((l, i) => (
                <motion.div
                  key={l.code}
                  className="sublinea-card"
                  style={{ "--accent": l.color }}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, delay: reduceMotion ? 0 : i * 0.06 }}
                >
                  <span className="card-corner card-corner--tl" />
                  <span className="card-corner card-corner--br" />
                  <div className="sublinea-icon">{l.icon}</div>
                  <div className="sublinea-tag">[{l.code}]</div>
                  <h4>{l.title}</h4>
                  <p>{l.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ===================== MISIÓN / VISIÓN ===================== */}
          <div className="mv-grid">
            <motion.div className="mv-card" {...fadeUp(0)}>
              <AimOutlined className="mv-icon" />
              <h3>Misión</h3>
              <p>
                Impulsar la investigación científica abierta a través de
                proyectos con impacto real, formando a nuestros exploradores
                mediante el aprendizaje práctico y generando conocimiento
                libre que aborde problemáticas de nuestra comunidad.
              </p>
            </motion.div>
            <motion.div className="mv-card" {...fadeUp(0.08)}>
              <EyeOutlined className="mv-icon" />
              <h3>Visión</h3>
              <p>
                Ser un referente de ciencia abierta en Latinoamérica,
                contribuyendo al conocimiento científico con impacto social
                local y alcance global.
              </p>
            </motion.div>
          </div>

          {/* ===================== FINANCIAMIENTO ===================== */}
          <motion.div className="grant-card" {...fadeUp(0)}>
            <div className="grant-icon">
              <TrophyOutlined />
            </div>
            <div className="grant-body">
              <span className="grant-eyebrow">Financiamiento obtenido</span>
              <h3>Beca de Fortalecimiento a Colectivos (2026)</h3>
              <p>
                Otorgada por el <strong>Instituto Municipal de la Juventud
                (IMJU)</strong> de León, para impulsar{" "}
                <strong>León Bio-Lab</strong>, nuestro observatorio de
                investigación ambiental con IoT, IA y Big Data.
              </p>
              <button className="grant-link" onClick={() => navigate("/projects")}>
                Conocer el proyecto <ArrowRightOutlined />
              </button>
            </div>
          </motion.div>

          {/* ===================== RECONOCIMIENTOS ===================== */}
          <motion.section className="about-section" {...fadeUp(0)}>
            <span className="section-label">Participaciones</span>
            <div className="recognitions-grid">
              {RECOGNITIONS.map((r, i) => (
                <motion.div
                  key={r.title + r.year}
                  className="recognition-card"
                  style={{ "--accent": r.color }}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, delay: reduceMotion ? 0 : i * 0.06 }}
                >
                  <div className="recognition-icon">{r.icon}</div>
                  <div>
                    <div className="recognition-year">{r.year}</div>
                    <h4>{r.title}</h4>
                    <span className="recognition-place">{r.place}</span>
                    <p>{r.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ===================== QUOTE ===================== */}
          <motion.div className="quote-block" {...fadeUp(0)}>
            <p>“La ciencia es la creencia en la ignorancia de los expertos.”</p>
            <span>— Richard Feynman</span>
          </motion.div>

          {/* ===================== CTA ÚNETE ===================== */}
          <motion.div className="join-box" {...fadeUp(0)}>
            <div className="join-box__header">
              <ExperimentOutlined />
              <span>SÚMATE COMO EXPLORADOR</span>
            </div>
            <div className="join-box__body">
              <h3>¿Quieres explorar con nosotros?</h3>
              <p>
                No buscamos investigadores, buscamos exploradores. Si te
                interesa la ciencia abierta y quieres sumarte a una línea de
                investigación en curso, regístrate y nos pondremos en
                contacto contigo.
              </p>
              <div className="join-box__actions">
                <a
                  href={JOIN_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <UserAddOutlined />
                  Llenar formulario de registro
                </a>
              </div>
            </div>
          </motion.div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .about-page {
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
        }

        /* ---------- FONDO ---------- */
        .lab-backdrop { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: var(--bg); }
        .lab-texture { width: 100vw; height: 100dvh; opacity: 0.05; }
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

        /* ---------- SHELL ---------- */
        .about-shell { position: relative; z-index: 1; min-height: 100dvh; display: flex; flex-direction: column; }
        .about-main { flex: 1; width: 100%; max-width: 980px; margin: 0 auto; padding: 64px 20px 96px; display: flex; flex-direction: column; gap: 56px; }

        .about-section { display: flex; flex-direction: column; }

        /* ---------- HERO (centrado) ---------- */
        .about-hero { display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; max-width: 680px; margin: 0 auto; }
        .about-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          color: var(--ink); border: 1px solid var(--line);
          background: var(--surface); padding: 6px 16px; border-radius: 999px;
        }
        .eyebrow-icon { color: var(--accent); font-size: 14px; }
        .about-title-wrap { display: flex; flex-direction: column; align-items: center; }
        .about-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(48px, 9vw, 96px); line-height: 0.9; margin: 0; letter-spacing: 0.01em;
          background: linear-gradient(180deg, var(--ink), #48565C 160%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .about-title__bar { width: 64px; height: 3px; margin-top: 14px; border-radius: 2px; background: var(--accent); }
        .about-subtitle { margin: 0; font-size: 15.5px; line-height: 1.75; color: var(--ink-dim); max-width: 600px; text-wrap: pretty; }

        .about-actions { display: flex; justify-content: center; margin-top: 4px; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--dark); color: var(--dark-ink); border: none; text-decoration: none;
          padding: 11px 22px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .btn-primary:hover { background: #000; transform: translateY(-1px); }

        .about-metrics { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 8px; }
        .metric-badge {
          display: flex; align-items: baseline; gap: 8px;
          background: var(--surface); border: 1px solid var(--line);
          padding: 8px 16px; border-radius: 6px;
        }
        .metric-val { font-family: 'IBM Plex Mono', monospace; font-size: 18px; font-weight: 600; color: var(--ink); }
        .metric-lbl { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; letter-spacing: 0.08em; color: var(--ink-dim); text-transform: uppercase; }

        /* ---------- SECTION LABEL ---------- */
        .section-label {
          display: block; text-align: left;
          font-size: 11.5px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
          color: var(--ink-dim); font-family: 'IBM Plex Mono', monospace; margin-bottom: 18px;
        }

        /* ---------- FUNDADORES (grupo centrado, tarjeta alineada a la izq) ---------- */
        .founders-row { display: flex; align-items: center; justify-content: center; gap: 22px; flex-wrap: wrap; }
        .founder-card {
          display: flex; align-items: center; gap: 14px; text-align: left;
          background: var(--surface); border: 1px solid var(--line); border-radius: 10px;
          padding: 14px 22px; min-width: 220px;
        }
        .founder-avatar {
          flex-shrink: 0; width: 48px; height: 48px; border-radius: 50%;
          background: var(--dark); color: #fff; display: flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace; font-weight: 700; font-size: 15px;
        }
        .founder-info h4 { margin: 0; font-size: 16px; font-weight: 700; color: var(--ink); }
        .founder-role { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.06em; }
        .founders-joiner { font-family: 'Big Shoulders Display', sans-serif; font-size: 26px; font-weight: 700; color: var(--ink-dim); }

        /* ---------- LÍNEAS DE INVESTIGACIÓN (izquierda) ---------- */
        .linea-base-card {
          text-align: left; background: var(--dark); color: var(--dark-ink);
          border-radius: 12px; padding: 28px 30px; position: relative; overflow: hidden;
        }
        .linea-base-card::after {
          content: ""; position: absolute; inset: 0;
          background: radial-gradient(circle at 100% 0%, rgba(11,114,185,0.35), transparent 60%);
          pointer-events: none;
        }
        .linea-base-tag {
          display: inline-block; font-family: 'IBM Plex Mono', monospace; font-size: 10.5px;
          font-weight: 700; letter-spacing: 0.12em; color: var(--accent);
          border: 1px solid rgba(11,114,185,0.5); border-radius: 999px; padding: 4px 12px; margin-bottom: 14px;
        }
        .linea-base-card h3 {
          margin: 0 0 12px; font-weight: 700; line-height: 1.3; position: relative;
          font-size: clamp(20px, 2.6vw, 27px);
        }
        .linea-base-card p {
          margin: 0; font-size: 14px; line-height: 1.7; color: rgba(235,240,242,0.78); max-width: 640px; position: relative;
        }

        .lineas-connector { width: 2px; height: 28px; background: var(--line); margin: 0 auto; }

        .sublineas-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
        .sublinea-card {
          position: relative; text-align: left; background: var(--surface); border: 1px solid var(--line);
          border-radius: 10px; padding: 18px 18px 16px; transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .sublinea-card:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(14,20,23,0.08); border-color: color-mix(in srgb, var(--accent) 40%, var(--line)); }
        .card-corner { position: absolute; width: 9px; height: 9px; border: 1.5px solid var(--accent); opacity: 0; transition: opacity 0.25s ease; }
        .card-corner--tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .card-corner--br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
        .sublinea-card:hover .card-corner { opacity: 1; }
        .sublinea-icon {
          width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
          background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); font-size: 15px; margin-bottom: 10px;
        }
        .sublinea-tag { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 700; color: var(--accent); margin-bottom: 4px; }
        .sublinea-card h4 { margin: 0 0 6px; font-size: 15px; font-weight: 700; line-height: 1.35; color: var(--ink); }
        .sublinea-card p { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--ink-dim); }

        /* ---------- MISIÓN / VISIÓN ---------- */
        .mv-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .mv-card { text-align: left; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 24px; }
        .mv-icon { font-size: 20px; color: var(--accent); margin-bottom: 10px; }
        .mv-card h3 { margin: 0 0 8px; font-size: 17px; font-weight: 700; color: var(--ink); }
        .mv-card p { margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--ink-dim); }

        /* ---------- FINANCIAMIENTO ---------- */
        .grant-card { display: flex; gap: 20px; align-items: flex-start; text-align: left; background: var(--dark); color: #fff; border-radius: 14px; padding: 28px; box-shadow: 0 16px 32px rgba(14,20,23,0.12); }
        .grant-icon { flex-shrink: 0; width: 52px; height: 52px; border-radius: 12px; background: #FFD70022; color: #FFD700; display: flex; align-items: center; justify-content: center; font-size: 24px; }
        .grant-body { flex: 1; min-width: 0; }
        .grant-eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #FFD700; }
        .grant-body h3 { margin: 8px 0 10px; font-size: 19px; font-weight: 700; }
        .grant-body p { margin: 0 0 16px; font-size: 13.5px; line-height: 1.65; color: rgba(255,255,255,0.82); }
        .grant-link {
          display: inline-flex; align-items: center; gap: 6px; background: #fff; color: #111; border: none;
          border-radius: 30px; font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600;
          padding: 9px 18px; cursor: pointer; transition: opacity 0.2s ease;
        }
        .grant-link:hover { opacity: 0.85; }

        /* ---------- RECONOCIMIENTOS ---------- */
        .recognitions-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .recognition-card { text-align: left; display: flex; gap: 14px; background: var(--surface); border: 1px solid var(--line); border-left: 3px solid var(--accent); border-radius: 10px; padding: 16px 18px; }
        .recognition-icon { flex-shrink: 0; width: 34px; height: 34px; border-radius: 10px; background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 15px; }
        .recognition-year { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; color: var(--accent); }
        .recognition-card h4 { margin: 2px 0 2px; font-size: 14px; font-weight: 700; color: var(--ink); }
        .recognition-place { font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; color: var(--ink-dim); }
        .recognition-card p { margin: 6px 0 0; font-size: 12.5px; line-height: 1.55; color: var(--ink-dim); }

        /* ---------- QUOTE (centrado) ---------- */
        .quote-block { text-align: center; padding-top: 32px; border-top: 1px solid var(--line); }
        .quote-block p { margin: 0 0 8px; font-size: 18px; font-style: italic; color: var(--ink); font-family: 'IBM Plex Sans', sans-serif; }
        .quote-block span { font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; color: var(--ink-dim); }

        /* ---------- CTA ÚNETE ---------- */
        .join-box { text-align: left; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(14,20,23,0.03); }
        .join-box__header {
          display: flex; align-items: center; gap: 8px; background: var(--surface-alt); padding: 12px 20px;
          border-bottom: 1px solid var(--line); font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600; color: var(--ink);
        }
        .join-box__body { padding: 32px 28px; }
        .join-box__body h3 { margin: 0 0 10px; font-size: 22px; font-weight: 700; color: var(--ink); }
        .join-box__body p { margin: 0 0 24px; font-size: 14px; line-height: 1.65; color: var(--ink-dim); max-width: 640px; }
        .join-box__actions { display: flex; }

        /* ---------- ACCESIBILIDAD ---------- */
        .btn-primary:focus-visible, .grant-link:focus-visible {
          outline: 2px solid var(--accent); outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .sublinea-card, .btn-primary { transition: none !important; }
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 768px) {
          .mv-grid, .recognitions-grid { grid-template-columns: 1fr; }
          .sublineas-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
        }
        @media (max-width: 640px) {
          .about-main { padding: 48px 16px 72px; gap: 44px; }
          .grant-card { flex-direction: column; align-items: flex-start; }
          .founders-row { flex-direction: column; }
          .founders-joiner { display: none; }
          .founder-card { width: 100%; }
          .card-corner { display: none; }
        }
      `}</style>
    </Layout>
  );
};

export default About;