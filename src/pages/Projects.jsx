import React, { useState, useMemo } from "react";
import { Layout } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  CalendarOutlined,
  GlobalOutlined,
  MailOutlined,
  SearchOutlined,
  ExperimentOutlined,
  CompassOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import SvgComponent from "../assets/textura.jsx";
import proyectos from "../data/proyectos.json";

/* =========================
   TAXONOMÍA CIENTÍFICA DE LÍNEAS / SUBLÍNEAS
========================= */
const CATEGORY_TAGS = {
  instrumentacion: { code: "INST", label: "Instrumentación científica abierta" },
  tecnologia: { code: "INST", label: "Instrumentación científica abierta" },
  geoespacial: { code: "GEO", label: "Inteligencia ambiental y geoespacial" },
  ambiental: { code: "GEO", label: "Inteligencia ambiental y geoespacial" },
  ciudadana: { code: "CIT", label: "Ciencia ciudadana y redes distribuidas" },
  social: { code: "CIT", label: "Ciencia ciudadana y redes distribuidas" },
  biologia: { code: "BIO", label: "Bio-observación urbana" },
  salud: { code: "BIO", label: "Bio-observación urbana" },
  computacion: { code: "COMP", label: "Computación científica abierta" },
  investigacion: { code: "COMP", label: "Computación científica abierta" },
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || "SMX";

const formatDate = (dateStr) => {
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("es-MX", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr || "En curso";
  }
};

/* =========================
   FONDO BLUEPRINT — SALA BLANCA / LABORATORIO
========================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-vignette" />
  </div>
);

/* =========================
   TARJETA CIENTÍFICA DE PROYECTO ("LAB CARD")
========================= */
const ProjectCard = ({ project, index, reduceMotion }) => {
  const cat = CATEGORY_TAGS[project.categoria?.toLowerCase()] || {
    code: "LAB",
    label: "Observación ambiental y urbana",
  };

  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* MARCAS DE REGISTRO TÉCNICO EN ESQUINAS */}
      <span className="card-corner card-corner--tl" />
      <span className="card-corner card-corner--tr" />
      <span className="card-corner card-corner--bl" />
      <span className="card-corner card-corner--br" />

      {/* CABECERA CON IDENTIFICACIÓN DEL PROYECTO */}
      <div className="project-card__header">
        <div className="project-card__logo-wrap">
          {project.logo ? (
            <img
              src={project.logo}
              alt={`Logo de ${project.nombre}`}
              className="project-card__logo"
            />
          ) : (
            <div className="project-card__logo project-card__logo--fallback">
              {getInitials(project.nombre)}
            </div>
          )}
        </div>

        <div className="project-card__title-block">
          <div className="project-card__tag">
            <span className="tag-code">[{cat.code}]</span>
            <span className="tag-label">{cat.label}</span>
          </div>
          <h3 className="project-card__title">{project.nombre}</h3>
        </div>

        <span
          className={`status-pill ${
            project.active ? "status-pill--active" : "status-pill--inactive"
          }`}
        >
          <span className="status-dot" />
          {project.active ? "Activo" : "Inactivo"}
        </span>
      </div>

      {/* DESCRIPCIÓN DEL PROYECTO */}
      <div className="project-card__body">
        <p className="project-card__desc">{project.descripcion}</p>
      </div>

      {/* METADATA OPERATIVA (LÍDER & EXPLORADORES) */}
      <div className="project-card__meta">
        <div className="meta-item">
          <span className="meta-label">
            <UserOutlined /> LÍDER:
          </span>
          <span className="meta-value">{project.coordinador || "Equipo Singularity"}</span>
        </div>

        <div className="meta-item">
          <span className="meta-label">
            <TeamOutlined /> EXPLORADORES:
          </span>
          <span className="meta-value">
            {project.persons || 1}{" "}
            {project.persons === 1 ? "explorador" : "exploradores"}
          </span>
        </div>

        <div className="meta-item">
          <span className="meta-label">
            <CalendarOutlined /> INICIO:
          </span>
          <span className="meta-value">{formatDate(project.date)}</span>
        </div>
      </div>

      {/* PIE DE ACCIÓN CIENTÍFICA */}
      <div className="project-card__footer">
        {project.web ? (
          <a
            href={project.web}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-explore"
          >
            <GlobalOutlined />
            <span>Explorar proyecto</span>
            <ArrowRightOutlined className="btn-arrow" />
          </a>
        ) : (
          <span className="btn-explore btn-explore--disabled">
            <ExperimentOutlined />
            <span>Despliegue interno / En campo</span>
          </span>
        )}

        {project.email && (
          <a
            href={`mailto:${project.email}`}
            className="btn-contact"
            title={`Contactar al líder: ${project.coordinador}`}
            aria-label={`Contactar al líder del proyecto ${project.nombre}`}
          >
            <MailOutlined />
          </a>
        )}
      </div>
    </motion.article>
  );
};

/* =========================
   PÁGINA PRINCIPAL: PROYECTOS
========================= */
const Projects = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState("ALL");

  const handleNavigate = (key) => navigate(`/${key === "home" ? "" : key}`);

  // Filtrado de proyectos en memoria
  const filteredProjects = useMemo(() => {
    const s = searchTerm.toLowerCase().trim();
    return proyectos.filter((project) => {
      const catKey = project.categoria?.toLowerCase() || "";
      const matchCat =
        selectedCat === "ALL" ||
        catKey === selectedCat ||
        CATEGORY_TAGS[catKey]?.code === selectedCat;

      const matchText =
        !s ||
        project.nombre.toLowerCase().includes(s) ||
        project.descripcion.toLowerCase().includes(s) ||
        (project.coordinador && project.coordinador.toLowerCase().includes(s));

      return matchCat && matchText;
    });
  }, [searchTerm, selectedCat]);

  const activeCount = useMemo(
    () => proyectos.filter((p) => p.active).length,
    []
  );

  const totalExplorers = useMemo(
    () => proyectos.reduce((acc, p) => acc + (Number(p.persons) || 1), 0),
    []
  );

  return (
    <Layout className="projects-page" style={{ minHeight: "100dvh" }}>
      <LabBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="proyects"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="projects-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <main className="projects-main">
          {/* HERO CIENTÍFICO */}
          <motion.div
            className="projects-hero"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.55 }}
          >
            <div className="projects-eyebrow">
              <CompassOutlined className="eyebrow-icon" />
              <span>singularity-mx / open-science-lab</span>
            </div>

            <div className="projects-title-wrap">
              <h1 className="projects-title">Proyectos</h1>
              <span className="projects-title__bar" />
            </div>

            <p className="projects-subtitle">
              Construimos sistemas abiertos para observar, medir y analizar
              fenómenos ambientales y biológicos urbanos mediante sensores, datos
              distribuidos, análisis computacional y ciencia ciudadana.
            </p>

            {/* BARRA DE METRICAS */}
            <div className="projects-metrics">
              <div className="metric-badge">
                <span className="metric-val">{proyectos.length}</span>
                <span className="metric-lbl">PROYECTOS</span>
              </div>
              <div className="metric-badge">
                <span className="metric-val text-blue">{activeCount}</span>
                <span className="metric-lbl">EN MONITOREO</span>
              </div>
              <div className="metric-badge">
                <span className="metric-val">{totalExplorers}</span>
                <span className="metric-lbl">EXPLORADORES</span>
              </div>
            </div>
          </motion.div>

          {/* BARRA DE BUSQUEDA Y FILTROS ESTILO LABORATORIO */}
          <div className="projects-controls">
            <div className="search-bar">
              <SearchOutlined className="search-icon" />
              <input
                type="text"
                placeholder="Buscar proyecto por nombre, líder o palabra clave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="search-clear"
                  aria-label="Limpiar búsqueda"
                >
                  [ESC]
                </button>
              )}
            </div>

            <div className="filter-chips" role="tablist">
              <button
                type="button"
                className={`chip ${selectedCat === "ALL" ? "chip--active" : ""}`}
                onClick={() => setSelectedCat("ALL")}
              >
                Todos ({proyectos.length})
              </button>
              {["INST", "GEO", "CIT", "BIO", "COMP"].map((code) => {
                const item = Object.values(CATEGORY_TAGS).find(
                  (t) => t.code === code
                );
                if (!item) return null;
                const count = proyectos.filter(
                  (p) => CATEGORY_TAGS[p.categoria?.toLowerCase()]?.code === code
                ).length;
                if (count === 0) return null;
                return (
                  <button
                    key={code}
                    type="button"
                    className={`chip ${
                      selectedCat === code ? "chip--active" : ""
                    }`}
                    onClick={() => setSelectedCat(code)}
                  >
                    [{code}] {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* GRID DE PROYECTOS */}
          {filteredProjects.length > 0 ? (
            <div className="projects-grid">
              {filteredProjects.map((project, i) => (
                <ProjectCard
                  key={project.id ?? project.nombre}
                  project={project}
                  index={i}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          ) : (
            <div className="empty-lab">
              <ExperimentOutlined className="empty-lab__icon" />
              <p className="empty-lab__title">Sin registros activos</p>
              <p className="empty-lab__msg">
                No se encontró ningún proyecto con el filtro o palabra clave
                indicada en nuestra base de datos.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCat("ALL");
                }}
                className="empty-lab__btn"
              >
                Restablecer filtros
              </button>
            </div>
          )}

          {/* CTA FINAL ESTILO LICENCIA DE CIENCIA ABIERTA */}
          <motion.div
            className="collaboration-box"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0.2 : 0.5 }}
          >
            <div className="collaboration-box__header">
              <ExperimentOutlined />
              <span>COLABORACIÓN / OPEN SCIENCE</span>
            </div>
            <div className="collaboration-box__body">
              <h3>¿Tienes una iniciativa de observación o investigación urbana?</h3>
              <p>
                Nuestras metodologías y hardware son de acceso abierto. Puedes
                sumarte como explorador a proyectos en curso, proponer una
                nueva línea de investigación o utilizar nuestros datos y sensores en
                tu propia comunidad.
              </p>
              <div className="collaboration-box__actions">
                <button
                  type="button"
                  onClick={() => navigate("/contact")}
                  className="btn-primary"
                >
                  Proponer iniciativa
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/tools")}
                  className="btn-secondary"
                >
                  Ver herramientas y repositorios
                </button>
              </div>
            </div>
          </motion.div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .projects-page {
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

        /* ---------- FONDO BLUEPRINT ---------- */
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
        .projects-shell { position: relative; z-index: 1; min-height: 100dvh; display: flex; flex-direction: column; }
        .projects-main { flex: 1; width: 100%; max-width: 1160px; margin: 0 auto; padding: 64px 20px 88px; }

        /* ---------- HERO ---------- */
        .projects-hero {
          display: flex; flex-direction: column; align-items: center; gap: 18px;
          text-align: center; max-width: 720px; margin: 0 auto 48px;
        }
        .projects-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          color: var(--ink); border: 1px solid var(--line);
          background: var(--surface); padding: 6px 16px; border-radius: 999px;
        }
        .eyebrow-icon { color: var(--accent); font-size: 14px; }
        .projects-title-wrap { display: flex; flex-direction: column; align-items: center; }
        .projects-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(48px, 9vw, 96px); line-height: 0.9; margin: 0; letter-spacing: 0.01em;
          background: linear-gradient(180deg, var(--ink), #48565C 160%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .projects-title__bar { width: 64px; height: 3px; margin-top: 14px; border-radius: 2px; background: var(--accent); }
        .projects-subtitle { margin: 0; font-size: 15.5px; line-height: 1.75; color: var(--ink-dim); max-width: 620px; }

        /* METRIC BADGES */
        .projects-metrics {
          display: flex; flex-wrap: wrap; justify-content: center; gap: 16px;
          margin-top: 8px;
        }
        .metric-badge {
          display: flex; align-items: baseline; gap: 8px;
          background: var(--surface); border: 1px solid var(--line);
          padding: 8px 16px; border-radius: 6px;
        }
        .metric-val { font-family: 'IBM Plex Mono', monospace; font-size: 18px; font-weight: 600; color: var(--ink); }
        .metric-val.text-blue { color: var(--accent); }
        .metric-lbl { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; letter-spacing: 0.08em; color: var(--ink-dim); }

        /* ---------- BARRA DE CONTROLES & FILTROS ---------- */
        .projects-controls {
          display: flex; flex-direction: column; gap: 16px;
          margin-bottom: 36px;
        }
        .search-bar {
          position: relative; display: flex; align-items: center;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 0 16px; height: 48px;
          box-shadow: 0 1px 2px rgba(14,20,23,0.03);
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .search-bar:focus-within {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(11,114,185,0.12);
        }
        .search-icon { color: var(--ink-dim); font-size: 16px; margin-right: 12px; }
        .search-input {
          flex: 1; border: none; background: transparent; font-family: 'IBM Plex Mono', monospace;
          font-size: 13.5px; color: var(--ink); outline: none;
        }
        .search-input::placeholder { color: #8F9D9D; }
        .search-clear {
          background: var(--surface-alt); border: 1px solid var(--line); border-radius: 4px;
          color: var(--ink-dim); font-family: 'IBM Plex Mono', monospace; font-size: 10.5px;
          padding: 3px 8px; cursor: pointer; transition: color 0.2s ease;
        }
        .search-clear:hover { color: var(--ink); }

        .filter-chips {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .chip {
          background: var(--surface); border: 1px solid var(--line); border-radius: 4px;
          padding: 6px 14px; font-family: 'IBM Plex Mono', monospace; font-size: 11.5px;
          color: var(--ink-dim); cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .chip:hover { color: var(--ink); border-color: rgba(14,20,23,0.3); }
        .chip--active {
          background: var(--dark); color: var(--dark-ink); border-color: var(--dark);
        }

        /* ---------- GRID DE PROYECTOS ---------- */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 20px;
        }

        /* ---------- PROJECT CARD (TARJETA CIENTÍFICA) ---------- */
        .project-card {
          position: relative; display: flex; flex-direction: column;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          overflow: hidden; box-shadow: 0 1px 3px rgba(14,20,23,0.04);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-3px);
          border-color: rgba(11,114,185,0.4);
          box-shadow: 0 16px 32px rgba(14,20,23,0.08);
        }
        .card-corner { position: absolute; width: 10px; height: 10px; border: 1.5px solid var(--accent); opacity: 0; transition: opacity 0.25s ease; z-index: 3; }
        .card-corner--tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .card-corner--tr { top: 6px; right: 6px; border-left: none; border-bottom: none; }
        .card-corner--bl { bottom: 6px; left: 6px; border-right: none; border-top: none; }
        .card-corner--br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
        .project-card:hover .card-corner { opacity: 1; }

        /* HEADER PROYECTO */
        .project-card__header {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 20px 20px 16px; border-bottom: 1px solid rgba(14,20,23,0.06);
          background: var(--surface-alt);
        }
        .project-card__logo-wrap { flex-shrink: 0; }
        .project-card__logo {
          width: 52px; height: 52px; border-radius: 6px; object-fit: contain;
          background: var(--surface); border: 1px solid var(--line); padding: 6px;
        }
        .project-card__logo--fallback {
          display: flex; align-items: center; justify-content: center;
          background: var(--dark); color: #FFF; font-weight: 700;
          font-family: 'IBM Plex Mono', monospace; font-size: 14px; padding: 0;
        }

        .project-card__title-block { flex: 1; min-width: 0; }
        .project-card__tag {
          display: flex; align-items: center; gap: 6px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          color: var(--ink-dim); margin-bottom: 4px;
        }
        .tag-code { color: var(--accent); font-weight: 600; }
        .tag-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

        .project-card__title {
          margin: 0; font-size: 16px; font-weight: 600;
          line-height: 1.3; color: var(--ink);
        }

        .status-pill {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600;
          padding: 3px 10px; border-radius: 99px; white-space: nowrap;
          border: 1px solid transparent; flex-shrink: 0;
        }
        .status-pill--active {
          color: var(--ink); background: rgba(14,20,23,0.06);
        }
        .status-pill--inactive {
          color: var(--ink-dim); background: transparent; border-color: var(--line);
        }
        .status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
        .status-pill--inactive .status-dot { background: var(--ink-dim); opacity: 0.5; }

        /* BODY PROYECTO */
        .project-card__body {
          padding: 18px 20px; flex: 1;
        }
        .project-card__desc {
          margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--ink-dim);
        }

        /* META PROYECTO */
        .project-card__meta {
          display: flex; flex-direction: column; gap: 8px;
          padding: 14px 20px; border-top: 1px solid var(--line);
          background: #FAFCFC; font-family: 'IBM Plex Mono', monospace; font-size: 11.5px;
        }
        .meta-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .meta-label { color: var(--ink-dim); display: flex; align-items: center; gap: 6px; font-weight: 500; }
        .meta-label .anticon { color: var(--accent); font-size: 13px; }
        .meta-value { color: var(--ink); font-weight: 600; }

        /* FOOTER PROYECTO */
        .project-card__footer {
          display: flex; align-items: stretch;
          border-top: 1px solid var(--line); background: var(--surface);
        }
        .btn-explore {
          flex: 1; display: flex; align-items: center; gap: 10px;
          padding: 12px 20px; background: var(--dark); color: var(--dark-ink);
          text-decoration: none; font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; font-weight: 500; transition: background 0.2s ease;
        }
        .btn-explore:hover { background: #000; }
        .btn-arrow { margin-left: auto; transition: transform 0.2s ease; }
        .btn-explore:hover .btn-arrow { transform: translateX(3px); color: var(--accent); }

        .btn-explore--disabled {
          background: var(--surface-alt); color: var(--ink-dim);
          cursor: default; font-weight: 400;
        }

        .btn-contact {
          display: flex; align-items: center; justify-content: center;
          width: 48px; border-left: 1px solid var(--line);
          background: var(--surface); color: var(--ink); font-size: 15px;
          text-decoration: none; transition: background 0.2s ease, color 0.2s ease;
        }
        .btn-contact:hover { background: var(--surface-alt); color: var(--accent); }

        /* ---------- ESTADO VACÍO (LABORATORIO) ---------- */
        .empty-lab {
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 40px 24px; text-align: center;
          font-family: 'IBM Plex Mono', monospace;
        }
        .empty-lab__icon { font-size: 28px; color: var(--ink-dim); margin-bottom: 12px; }
        .empty-lab__title { font-weight: 600; color: var(--ink); font-size: 15px; margin: 0 0 6px; }
        .empty-lab__msg { color: var(--ink-dim); font-size: 13px; max-width: 440px; margin: 0 auto 20px; font-family: 'IBM Plex Sans', sans-serif; }
        .empty-lab__btn {
          background: var(--dark); color: var(--dark-ink); border: none;
          padding: 8px 18px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; cursor: pointer; transition: background 0.2s ease;
        }
        .empty-lab__btn:hover { background: #000; }

        /* ---------- CAJA DE COLABORACIÓN ---------- */
        .collaboration-box {
          margin-top: 64px; background: var(--surface); border: 1px solid var(--line);
          border-radius: 6px; overflow: hidden; box-shadow: 0 4px 12px rgba(14,20,23,0.03);
        }
        .collaboration-box__header {
          display: flex; align-items: center; gap: 8px;
          background: var(--surface-alt); padding: 12px 20px;
          border-bottom: 1px solid var(--line);
          font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600;
          color: var(--ink);
        }
        .collaboration-box__body { padding: 32px 28px; }
        .collaboration-box__body h3 {
          margin: 0 0 10px; font-size: 20px; font-weight: 700; color: var(--ink);
        }
        .collaboration-box__body p {
          margin: 0 0 24px; font-size: 14px; line-height: 1.65;
          color: var(--ink-dim); max-width: 680px;
        }
        .collaboration-box__actions { display: flex; flex-wrap: wrap; gap: 14px; }
        .btn-primary {
          background: var(--dark); color: var(--dark-ink); border: none;
          padding: 11px 22px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .btn-primary:hover { background: #000; transform: translateY(-1px); }

        .btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--surface); color: var(--ink); border: 1px solid var(--line);
          padding: 10px 20px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px; font-weight: 600; cursor: pointer;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .btn-secondary:hover { border-color: var(--ink); transform: translateY(-1px); }

        /* ---------- ACCESIBILIDAD ---------- */
        .chip:focus-visible, .btn-primary:focus-visible, .btn-secondary:focus-visible, .btn-explore:focus-visible {
          outline: 2px solid var(--accent); outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .project-card, .btn-primary, .btn-secondary, .btn-arrow { transition: none !important; }
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .projects-metrics { gap: 8px; }
          .metric-badge { padding: 6px 12px; }
          .collaboration-box__body { padding: 24px 20px; }
        }
        @media (max-width: 640px) {
          .projects-main { padding: 48px 16px 64px; }
          .projects-hero { margin-bottom: 36px; }
          .card-corner { display: none; }
          .project-card__header { flex-direction: column; align-items: flex-start; gap: 10px; }
          .collaboration-box__actions { flex-direction: column; width: 100%; }
          .btn-primary, .btn-secondary { width: 100%; justify-content: center; }
        }
      `}</style>
    </Layout>
  );
};

export default Projects;