import React, { useState, useMemo } from "react";
import { Layout } from "antd";
import {
  GithubOutlined,
  BranchesOutlined,
  CodeOutlined,
  UserOutlined,
  SearchOutlined,
  FolderOpenOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import SvgComponent from "../assets/textura.jsx";
import herramientas from "../data/herramientas.json";

/* =========================
   SISTEMA DE ETIQUETAS DE REPOSITORIO
========================= */
const CATEGORY_TAGS = {
  investigacion: { code: "SCI", label: "Research / Lab", color: "#0B72B9" },
  visualizacion: { code: "VIZ", label: "Data Visualization", color: "#0B72B9" },
  automatizacion: { code: "AUTO", label: "Automation / CLI", color: "#0B72B9" },
  datos: { code: "DATA", label: "Data Processing", color: "#0B72B9" },
  web: { code: "WEB", label: "Web Application", color: "#0B72B9" },
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || "OP";

const getRepoPath = (url) => {
  try {
    const u = new URL(url);
    return u.pathname.replace(/^\/|\/$/g, "") || u.hostname;
  } catch {
    return url || "singularity-mx/repository";
  }
};

/* =========================
   FONDO BLUEPRINT — SALA BLANCA / TERMINAL
========================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-vignette" />
  </div>
);

/* =========================
   TARJETA ESTILO REPOSITORIO GITHUB ("REPO CARD")
========================= */
const RepoCard = ({ tool, index, reduceMotion }) => {
  const cat = CATEGORY_TAGS[tool.categoria] || {
    code: "BIN",
    label: "Open Tool",
    color: "#5C6B70",
  };

  const repoPath = getRepoPath(tool.repositorio);
  const pathParts = repoPath.split("/");
  const orgName = pathParts.length > 1 ? pathParts[0] : "singularity-mx";
  const repoName = pathParts.length > 1 ? pathParts[1] : pathParts[0];

  return (
    <motion.div
      className="repo-card"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.45,
        delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <span className="repo-card__bracket repo-card__bracket--tl" />
      <span className="repo-card__bracket repo-card__bracket--tr" />
      <span className="repo-card__bracket repo-card__bracket--bl" />
      <span className="repo-card__bracket repo-card__bracket--br" />

      {/* CABECERA ESTILO GITHUB (ORG / REPO + STATUS) */}
      <div className="repo-card__top">
        <div className="repo-card__title-wrap">
          <CodeOutlined className="repo-card__icon" />
          <span className="repo-card__path">
            <span className="repo-card__org">{orgName} /</span>
            <span className="repo-card__name">{repoName || tool.nombre}</span>
          </span>
        </div>

        <span
          className={`repo-card__badge ${
            tool.active ? "repo-card__badge--active" : "repo-card__badge--archive"
          }`}
        >
          <span className="badge-dot" />
          {tool.active ? "Public / Active" : "Archived"}
        </span>
      </div>

      {/* CUERPO DE DESCRIPCIÓN */}
      <div className="repo-card__body">
        <p className="repo-card__desc">{tool.descripcion}</p>

        {tool.author && (
          <div className="repo-card__author">
            <UserOutlined />
            <span>Maintainer: {tool.author}</span>
          </div>
        )}
      </div>

      {/* METADATA / ETIQUETAS DE TERMINAL */}
      <div className="repo-card__meta">
        <div className="repo-card__tag">
          <span className="repo-card__code">[{cat.code}]</span>
          <span>{cat.label}</span>
        </div>

        <div className="repo-card__stats">
          <span className="repo-stat" title="Licencia de código abierto">
            <FileTextOutlined /> GLP
          </span>
          <span className="repo-stat" title="Rama principal">
            <BranchesOutlined /> main
          </span>
        </div>
      </div>

      {/* PIE DE ENLACE AL CÓDIGO FUENTE */}
      {tool.repositorio ? (
        <a
          href={tool.repositorio}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-card__footer"
          aria-label={`Ver repositorio ${tool.nombre} en GitHub`}
        >
          <GithubOutlined className="footer-git-icon" />
          <span>Explorar código fuente</span>
          <span className="footer-arrow">→</span>
        </a>
      ) : (
        <div className="repo-card__footer repo-card__footer--disabled">
          <span>Repositorio privado u offline</span>
        </div>
      )}
    </motion.div>
  );
};

/* =========================
   PÁGINA PRINCIPAL: HERRAMIENTAS / REPOSITORIOS
========================= */
const Tools = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState("ALL");

  const handleNavigate = (key) => navigate(`/${key === "home" ? "" : key}`);

  // Filtrado optimizado en memoria
  const filteredTools = useMemo(() => {
    const s = searchTerm.toLowerCase().trim();
    return herramientas.filter((tool) => {
      const matchCat =
        selectedCat === "ALL" || tool.categoria === selectedCat;
      const matchText =
        !s ||
        tool.nombre.toLowerCase().includes(s) ||
        tool.descripcion.toLowerCase().includes(s) ||
        (tool.author && tool.author.toLowerCase().includes(s));
      return matchCat && matchText;
    });
  }, [searchTerm, selectedCat]);

  const activeCount = useMemo(
    () => herramientas.filter((t) => t.active).length,
    []
  );

  return (
    <Layout className="tools-page" style={{ minHeight: "100dvh" }}>
      <LabBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="tools"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="tools-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <main className="tools-main">
          {/* HERO ESTILO DIRECTORIO DE PROYECTOS */}
          <motion.div
            className="tools-hero"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.55 }}
          >
            <div className="tools-eyebrow">
              <FolderOpenOutlined className="eyebrow-icon" />
              <span>singularity-mx / tools-index</span>
            </div>

            <div className="tools-title-wrap">
              <h1 className="tools-title">Herramientas</h1>
              <span className="tools-title__bar" />
            </div>

            <p className="tools-subtitle">
              Catálogo de repositorios y software libre desarrollados por el
              colectivo para monitorización, análisis biológico y ciencia
              abierta.
            </p>

            {/* ESTADÍSTICAS DE REPOSITORIO */}
            <div className="tools-metrics">
              <div className="metric-badge">
                <span className="metric-val">{herramientas.length}</span>
                <span className="metric-lbl">REPOSITORIOS</span>
              </div>
              <div className="metric-badge">
                <span className="metric-val text-blue">{activeCount}</span>
                <span className="metric-lbl">ACTIVOS</span>
              </div>
              <div className="metric-badge">
                <span className="metric-val">100%</span>
                <span className="metric-lbl">OPEN SOURCE</span>
              </div>
            </div>
          </motion.div>

          {/* BARRA DE HERRAMIENTAS: BUSCADOR + FILTROS TIPO TERMINAL */}
          <div className="tools-controls">
            <div className="search-bar">
              <SearchOutlined className="search-icon" />
              <input
                type="text"
                placeholder="Buscar repositorio por nombre, autor o descripción..."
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
                Todos ({herramientas.length})
              </button>
              {Object.entries(CATEGORY_TAGS).map(([key, item]) => {
                const count = herramientas.filter(
                  (t) => t.categoria === key
                ).length;
                if (count === 0) return null;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`chip ${
                      selectedCat === key ? "chip--active" : ""
                    }`}
                    onClick={() => setSelectedCat(key)}
                  >
                    [{item.code}] {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* REPOSITORIOS (GRID) */}
          {filteredTools.length > 0 ? (
            <div className="repos-grid">
              {filteredTools.map((tool, i) => (
                <RepoCard
                  key={tool.id ?? tool.nombre}
                  tool={tool}
                  index={i}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          ) : (
            <div className="empty-terminal">
              <p className="empty-terminal__query">&gt; grep -ri "{searchTerm}"</p>
              <p className="empty-terminal__msg">
                0 resultados. No se encontró ninguna herramienta o repositorio
                coincidente en la indexación actual.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCat("ALL");
                }}
                className="empty-terminal__btn"
              >
                Restablecer filtros
              </button>
            </div>
          )}

          {/* CONTRIBUTE.md — SECCIÓN CTA AL ESTILO DE CONTRIBUCIÓN GITHUB */}
          <motion.div
            className="contribute-box"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0.2 : 0.5 }}
          >
            <div className="contribute-box__header">
              <FileTextOutlined />
              <span>CONTRIBUTE.md</span>
            </div>
            <div className="contribute-box__body">
              <h3>¿Quieres abrir un Pull Request o proponer una herramienta?</h3>
              <p>
                Todo el software del colectivo se rige por principios de código
                abierto. Puedes colaborar en cualquiera de nuestros repositorios,
                reportar <em>issues</em> o contribuir con tus propias librerías.
              </p>
              <div className="contribute-box__actions">
                <button
                  type="button"
                  onClick={() => navigate("/contact")}
                  className="btn-primary"
                >
                  Contactar al equipo
                </button>
                <a
                  href="https://github.com/Singularity-MX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GithubOutlined /> Organización en GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .tools-page {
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
        .tools-shell { position: relative; z-index: 1; min-height: 100dvh; display: flex; flex-direction: column; }
        .tools-main { flex: 1; width: 100%; max-width: 1140px; margin: 0 auto; padding: 64px 20px 88px; }

        /* ---------- HERO ---------- */
        .tools-hero {
          display: flex; flex-direction: column; align-items: center; gap: 18px;
          text-align: center; max-width: 680px; margin: 0 auto 48px;
        }
        .tools-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          color: var(--ink); border: 1px solid var(--line);
          background: var(--surface); padding: 6px 16px; border-radius: 999px;
        }
        .eyebrow-icon { color: var(--accent); font-size: 14px; }
        .tools-title-wrap { display: flex; flex-direction: column; align-items: center; }
        .tools-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(48px, 9vw, 96px); line-height: 0.9; margin: 0; letter-spacing: 0.01em;
          background: linear-gradient(180deg, var(--ink), #48565C 160%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .tools-title__bar { width: 64px; height: 3px; margin-top: 14px; border-radius: 2px; background: var(--accent); }
        .tools-subtitle { margin: 0; font-size: 15.5px; line-height: 1.75; color: var(--ink-dim); max-width: 560px; }

        /* METRIC BADGES */
        .tools-metrics {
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
        .tools-controls {
          display: flex; flex-direction: column; gap: 16px;
          margin-bottom: 36px;
        }
        .search-bar {
          position: relative; display: flex; align-items: center;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 0 16px; height: 46px;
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

        /* ---------- GRID REPOSITORIOS ---------- */
        .repos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        /* ---------- REPO CARD (TARJETA DE CÓDIGO) ---------- */
        .repo-card {
          position: relative; display: flex; flex-direction: column;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          overflow: hidden; box-shadow: 0 1px 3px rgba(14,20,23,0.04);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .repo-card:hover {
          transform: translateY(-3px);
          border-color: rgba(11,114,185,0.4);
          box-shadow: 0 16px 32px rgba(14,20,23,0.08);
        }
        .repo-card__bracket { position: absolute; width: 12px; height: 12px; border: 1.5px solid var(--accent); opacity: 0; transition: opacity 0.25s ease; z-index: 3; }
        .repo-card__bracket--tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .repo-card__bracket--tr { top: 6px; right: 6px; border-left: none; border-bottom: none; }
        .repo-card__bracket--bl { bottom: 6px; left: 6px; border-right: none; border-top: none; }
        .repo-card__bracket--br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
        .repo-card:hover .repo-card__bracket { opacity: 1; }

        /* HEADER REPO */
        .repo-card__top {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          padding: 16px 20px; border-bottom: 1px solid rgba(14,20,23,0.06);
          background: var(--surface-alt);
        }
        .repo-card__title-wrap {
          display: flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 13.5px;
          min-width: 0; flex: 1;
        }
        .repo-card__icon { color: var(--ink-dim); font-size: 15px; flex-shrink: 0; }
        .repo-card__path { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .repo-card__org { color: var(--ink-dim); font-weight: 400; }
        .repo-card__name { font-weight: 600; color: var(--ink); margin-left: 4px; }

        .repo-card__badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600;
          padding: 3px 10px; border-radius: 99px; white-space: nowrap;
          border: 1px solid transparent;
        }
        .repo-card__badge--active {
          color: var(--ink); background: rgba(14,20,23,0.06);
        }
        .repo-card__badge--archive {
          color: var(--ink-dim); background: transparent; border-color: var(--line);
        }
        .badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
        .repo-card__badge--archive .badge-dot { background: var(--ink-dim); opacity: 0.5; }

        /* BODY REPO */
        .repo-card__body {
          display: flex; flex-direction: column; gap: 14px;
          padding: 18px 20px; flex: 1;
        }
        .repo-card__desc {
          margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--ink-dim);
        }
        .repo-card__author {
          display: flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px;
          color: var(--ink-dim); margin-top: auto;
        }

        /* META REPO */
        .repo-card__meta {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          padding: 12px 20px; border-top: 1px solid var(--line);
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
        }
        .repo-card__tag { display: flex; align-items: center; gap: 6px; color: var(--ink-dim); }
        .repo-card__code { font-weight: 600; color: var(--accent); }
        .repo-card__stats { display: flex; align-items: center; gap: 12px; color: var(--ink-dim); }
        .repo-stat { display: flex; align-items: center; gap: 4px; }

        /* FOOTER REPO */
        .repo-card__footer {
          display: flex; align-items: center; gap: 10px;
          padding: 13px 20px; background: var(--dark); color: var(--dark-ink);
          text-decoration: none; font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; font-weight: 500; transition: background 0.2s ease;
        }
        .repo-card__footer:hover { background: #000; }
        .footer-git-icon { font-size: 15px; color: #FFF; }
        .footer-arrow { margin-left: auto; transition: transform 0.2s ease; }
        .repo-card__footer:hover .footer-arrow { transform: translateX(3px); color: var(--accent); }

        .repo-card__footer--disabled {
          background: var(--surface-alt); color: var(--ink-dim);
          border-top: 1px solid var(--line); cursor: default;
        }

        /* ---------- ESTADO VACÍO (TERMINAL) ---------- */
        .empty-terminal {
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 36px 24px; text-align: center;
          font-family: 'IBM Plex Mono', monospace;
        }
        .empty-terminal__query { color: var(--accent); font-weight: 600; margin: 0 0 10px; }
        .empty-terminal__msg { color: var(--ink-dim); font-size: 13px; max-width: 440px; margin: 0 auto 20px; }
        .empty-terminal__btn {
          background: var(--dark); color: var(--dark-ink); border: none;
          padding: 8px 18px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace;
          font-size: 12px; cursor: pointer; transition: background 0.2s ease;
        }
        .empty-terminal__btn:hover { background: #000; }

        /* ---------- CONTRIBUTE.md (CTA FINAL) ---------- */
        .contribute-box {
          margin-top: 64px; background: var(--surface); border: 1px solid var(--line);
          border-radius: 6px; overflow: hidden; box-shadow: 0 4px 12px rgba(14,20,23,0.03);
        }
        .contribute-box__header {
          display: flex; align-items: center; gap: 8px;
          background: var(--surface-alt); padding: 12px 20px;
          border-bottom: 1px solid var(--line);
          font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600;
          color: var(--ink);
        }
        .contribute-box__body {
          padding: 32px 28px;
        }
        .contribute-box__body h3 {
          margin: 0 0 10px; font-size: 20px; font-weight: 700; color: var(--ink);
        }
        .contribute-box__body p {
          margin: 0 0 24px; font-size: 14px; line-height: 1.65;
          color: var(--ink-dim); max-width: 680px;
        }
        .contribute-box__actions {
          display: flex; flex-wrap: wrap; gap: 14px;
        }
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
          font-size: 12.5px; font-weight: 600; text-decoration: none;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .btn-secondary:hover { border-color: var(--ink); transform: translateY(-1px); }

        /* ---------- ACCESIBILIDAD ---------- */
        .chip:focus-visible, .btn-primary:focus-visible, .btn-secondary:focus-visible, .repo-card__footer:focus-visible {
          outline: 2px solid var(--accent); outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .repo-card, .btn-primary, .btn-secondary, .footer-arrow { transition: none !important; }
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 768px) {
          .repos-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .tools-metrics { gap: 8px; }
          .metric-badge { padding: 6px 12px; }
          .contribute-box__body { padding: 24px 20px; }
        }
        @media (max-width: 640px) {
          .tools-main { padding: 48px 16px 64px; }
          .tools-hero { margin-bottom: 36px; }
          .repo-card__bracket { display: none; }
          .repo-card__top { flex-direction: column; align-items: flex-start; gap: 8px; }
          .contribute-box__actions { flex-direction: column; width: 100%; }
          .btn-primary, .btn-secondary { width: 100%; justify-content: center; }
        }
      `}</style>
    </Layout>
  );
};

export default Tools;