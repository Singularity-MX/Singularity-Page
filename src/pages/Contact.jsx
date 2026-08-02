import React from "react";
import { Layout } from "antd";
import {
  MailOutlined,
  EnvironmentOutlined,
  InstagramOutlined,
  GithubOutlined,
  FacebookOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar, { NAVBAR_HEIGHT } from "../components/layout/Navbar.jsx";
import logo from "../assets/Logo.png";
import letras from "../assets/Singularity.png";
import hoja from "../assets/cardSingularity.webp";
import SvgComponent from "../assets/textura.jsx";

/* =========================
   DATOS DE CONTACTO
========================= */
const CONTACT_CHANNELS = [
  {
    code: "SYS.01",
    label: "Correo oficial",
    value: "coordinacion@singularitymx.org",
    href: "mailto:coordinacion@singularitymx.org",
    icon: <MailOutlined />,
  },
  {
    code: "LOC.01",
    label: "Ubicación base",
    value: "León, Guanajuato, México",
    href: "https://maps.google.com/?q=León,Guanajuato,México",
    icon: <EnvironmentOutlined />,
  },
];

const SOCIAL_LINKS = [
  {
    code: "NET.IG",
    label: "Instagram",
    handle: "@singularity.open",
    url: "https://instagram.com/singularity.open",
    icon: <InstagramOutlined />,
  },
  {
    code: "NET.GH",
    label: "GitHub",
    handle: "Singularity-MX",
    url: "https://github.com/Singularity-MX",
    icon: <GithubOutlined />,
  },
  {
    code: "NET.FB",
    label: "Facebook",
    handle: "Singularity.py",
    url: "https://www.facebook.com/Singularity.py",
    icon: <FacebookOutlined />,
  },
];

/* =========================
   FONDO — SALA BLANCA / BLUEPRINT (SIN ESCÁNER)
========================= */
const LabBackdrop = () => (
  <div className="lab-backdrop" aria-hidden="true">
    <SvgComponent preserveAspectRatio="xMidYMid slice" className="lab-texture" />
    <div className="lab-grid" />
    <div className="lab-vignette" />
  </div>
);

/* =========================
   TARJETA DE IDENTIFICACIÓN — "PLACA TÉCNICA"
========================= */
const ProfileCard = ({ reduceMotion }) => (
  <motion.div
    className="profile-plate"
    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
  >
    <span className="profile-plate__bracket profile-plate__bracket--tl" />
    <span className="profile-plate__bracket profile-plate__bracket--tr" />
    <span className="profile-plate__bracket profile-plate__bracket--bl" />
    <span className="profile-plate__bracket profile-plate__bracket--br" />

    <div className="profile-plate__image-wrap">
      <img
        src={hoja}
        alt="Singularity — colectivo de ciencia abierta"
        className="profile-plate__image"
      />
      <div className="profile-plate__overlay" />
      <div className="profile-plate__badge">
        <span className="profile-plate__dot" />
        <span>[ID: SNG-MX-001] · ACTIVO</span>
      </div>
    </div>

    <div className="profile-plate__content">
      <div className="profile-plate__tag">
        <span className="profile-plate__code">[OPEN.SCI]</span>
        <span className="profile-plate__sub">Ciencia abierta & Software libre</span>
      </div>

      <h2 className="profile-plate__title">Singularity</h2>
      <p className="profile-plate__desc">
        Parte del movimiento global DIYbio y la DIYbiosphere. Creamos
        tecnología accesible para monitorear y entender nuestro entorno.
      </p>

      <div className="profile-plate__meta">
        <div className="profile-plate__meta-item">
          <span className="meta-label">STATUS</span>
          <span className="meta-value">OPERATIVO</span>
        </div>
        <div className="profile-plate__meta-item">
          <span className="meta-label">RED</span>
          <span className="meta-value">DIYBIOSPHERE</span>
        </div>
      </div>
    </div>
  </motion.div>
);

/* =========================
   PÁGINA DE CONTACTO
========================= */
const Contact = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const handleNavigate = (key) => navigate(`/${key === "home" ? "" : key}`);

  return (
    <Layout className="contact-page" style={{ minHeight: "100dvh" }}>
      <LabBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        initialSelectedKey="contact"
        logoIcon={<img src={logo} alt="logo" style={{ height: 40 }} />}
        logoText={<img src={letras} alt="text" style={{ height: 20 }} />}
      />

      <div className="contact-shell" style={{ paddingTop: NAVBAR_HEIGHT }}>
        <main className="contact-main">
          {/* HERO */}
          <motion.div
            className="contact-hero"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="contact-eyebrow">
              <span className="contact-dot" />
              Canales de comunicación
            </span>

            <div className="contact-title-wrap">
              <h1 className="contact-title">Contacto</h1>
              <span className="contact-title__bar" />
            </div>

            <p className="contact-subtitle">
              Ya sea que quieras colaborar, aliarte con nosotros o consultar
              información técnica sobre los proyectos del colectivo.
            </p>
          </motion.div>

          {/* GRID DE DOS COLUMNAS */}
          <div className="contact-grid">
            {/* COLUMNA IZQ - TARJETA DE ID */}
            <div className="contact-grid__col-left">
              <ProfileCard reduceMotion={reduceMotion} />
            </div>

            {/* COLUMNA DER - CANALES & REDES */}
            <div className="contact-grid__col-right">
              {/* CANALES DIRECTOS */}
              <div className="contact-section">
                <span className="section-header">
                  <span className="section-header__code">[SYS]</span>
                  <span className="section-header__title">Canales oficiales</span>
                </span>

                <div className="channel-list">
                  {CONTACT_CHANNELS.map((ch, i) => (
                    <motion.a
                      key={ch.code}
                      href={ch.href}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: reduceMotion ? 0 : 0.1 + i * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="channel-card"
                    >
                      <span className="channel-card__bracket channel-card__bracket--tl" />
                      <span className="channel-card__bracket channel-card__bracket--br" />

                      <div className="channel-card__icon">{ch.icon}</div>
                      <div className="channel-card__body">
                        <div className="channel-card__top">
                          <span className="channel-card__code">{ch.code}</span>
                          <span className="channel-card__label">{ch.label}</span>
                        </div>
                        <span className="channel-card__value">{ch.value}</span>
                      </div>
                      <ArrowRightOutlined className="channel-card__arrow" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* REDES SOCIALES */}
              <div className="contact-section">
                <span className="section-header">
                  <span className="section-header__code">[NET]</span>
                  <span className="section-header__title">Redes externas</span>
                </span>

                <div className="social-list">
                  {SOCIAL_LINKS.map((s, i) => (
                    <motion.a
                      key={s.code}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: reduceMotion ? 0 : 0.25 + i * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="social-card"
                    >
                      <div className="social-card__icon">{s.icon}</div>
                      <div className="social-card__text">
                        <span className="social-card__code">{s.code}</span>
                        <span className="social-card__label">{s.label}</span>
                        <span className="social-card__handle">{s.handle}</span>
                      </div>
                      <span className="social-card__action">→</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* TERMINAL CONSOLE CTA */}
              <div className="contact-console">
                <p className="contact-console__prompt">
                  &gt; status --network <span className="contact-cursor">_</span>
                </p>
                <p className="contact-console__desc">
                  Todas las comunicaciones públicas se archivan en nuestros
                  repositorios comunitarios bajo licencia de código abierto.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .contact-page {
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
        .contact-shell { position: relative; z-index: 1; min-height: 100dvh; display: flex; flex-direction: column; }
        .contact-main { flex: 1; width: 100%; max-width: 1140px; margin: 0 auto; padding: 64px 20px 88px; }

        /* ---------- HERO ---------- */
        .contact-hero { display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; max-width: 640px; margin: 0 auto 56px; }
        .contact-eyebrow {
          display: inline-flex; align-items: center; gap: 9px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--ink); border: 1px solid var(--line); background: var(--surface);
          padding: 6px 14px; border-radius: 999px;
        }
        .contact-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px rgba(11,114,185,0.6); }
        .contact-title-wrap { display: flex; flex-direction: column; align-items: center; }
        .contact-title {
          font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase;
          font-size: clamp(48px, 9vw, 104px); line-height: 0.9; margin: 0; letter-spacing: 0.01em;
          background: linear-gradient(180deg, var(--ink), #48565C 160%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .contact-title__bar { width: 64px; height: 3px; margin-top: 16px; border-radius: 2px; background: var(--accent); }
        .contact-subtitle { margin: 0; font-size: 15.5px; line-height: 1.75; color: var(--ink-dim); max-width: 520px; }

        /* ---------- GRID ---------- */
        .contact-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: 32px;
          align-items: stretch;
        }
        .contact-grid__col-right { display: flex; flex-direction: column; gap: 36px; }

        /* ---------- PLACA DE ID (IZQUIERDA) ---------- */
        .profile-plate {
          position: relative; display: flex; flex-direction: column; height: 100%;
          background: var(--surface); border: 1px solid var(--line); border-radius: 8px; overflow: hidden;
          box-shadow: 0 1px 3px rgba(14,20,23,0.04);
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .profile-plate:hover {
          border-color: rgba(11,114,185,0.4);
          box-shadow: 0 20px 40px rgba(14,20,23,0.08);
        }
        .profile-plate__bracket { position: absolute; width: 16px; height: 16px; border: 2px solid var(--accent); opacity: 0; transition: opacity 0.3s ease, transform 0.3s ease; z-index: 3; }
        .profile-plate__bracket--tl { top: 8px; left: 8px; border-right: none; border-bottom: none; transform: translate(4px, 4px); }
        .profile-plate__bracket--tr { top: 8px; right: 8px; border-left: none; border-bottom: none; transform: translate(-4px, 4px); }
        .profile-plate__bracket--bl { bottom: 8px; left: 8px; border-right: none; border-top: none; transform: translate(4px, -4px); }
        .profile-plate__bracket--br { bottom: 8px; right: 8px; border-left: none; border-top: none; transform: translate(-4px, -4px); }
        .profile-plate:hover .profile-plate__bracket { opacity: 1; transform: translate(0,0); }

        .profile-plate__image-wrap {
          position: relative; height: 260px; overflow: hidden;
          background-color: var(--dark);
          border-bottom: 1px solid var(--line);
        }
        .profile-plate__image {
          width: 100%; height: 100%; object-fit: cover;
          filter: grayscale(100%) contrast(105%);
          opacity: 0.75; transition: transform 0.6s ease, filter 0.6s ease;
        }
        .profile-plate:hover .profile-plate__image {
          transform: scale(1.03);
          filter: grayscale(85%) contrast(110%);
        }
        .profile-plate__overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(14,20,23,0.85) 100%);
        }
        .profile-plate__badge {
          position: absolute; bottom: 12px; left: 16px;
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600;
          color: var(--dark-ink); background: rgba(14,20,23,0.8);
          padding: 5px 12px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.12);
        }
        .profile-plate__dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }

        .profile-plate__content { display: flex; flex-direction: column; gap: 14px; padding: 24px; flex: 1; }
        .profile-plate__tag { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .profile-plate__code { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; color: var(--accent); }
        .profile-plate__sub { font-size: 11.5px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-dim); }
        .profile-plate__title { margin: 0; font-size: 24px; font-weight: 700; line-height: 1.2; color: var(--ink); }
        .profile-plate__desc { margin: 0; font-size: 14px; line-height: 1.65; color: var(--ink-dim); flex: 1; }

        .profile-plate__meta {
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
          margin-top: auto; padding-top: 16px; border-top: 1px dashed var(--line);
        }
        .profile-plate__meta-item { display: flex; flex-direction: column; gap: 3px; }
        .meta-label { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--ink-dim); }
        .meta-value { font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; color: var(--ink); }

        /* ---------- SECCIÓN DERECHA ---------- */
        .contact-section { display: flex; flex-direction: column; gap: 14px; }
        .section-header { display: flex; align-items: center; gap: 8px; }
        .section-header__code { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; color: var(--accent); }
        .section-header__title { font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-dim); }

        /* ---------- CANALES DIRECTOS ---------- */
        .channel-list { display: flex; flex-direction: column; gap: 14px; }
        .channel-card {
          position: relative; display: flex; align-items: center; gap: 16px;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 18px 20px; text-decoration: none; color: inherit;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .channel-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent);
          box-shadow: 0 12px 24px rgba(14,20,23,0.06);
        }
        .channel-card__bracket { position: absolute; width: 10px; height: 10px; border: 1.5px solid var(--accent); opacity: 0; transition: opacity 0.25s ease; }
        .channel-card__bracket--tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
        .channel-card__bracket--br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
        .channel-card:hover .channel-card__bracket { opacity: 1; }

        .channel-card__icon {
          width: 44px; height: 44px; border-radius: 6px;
          background: var(--surface-alt); color: var(--ink);
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; flex-shrink: 0;
          border: 1px solid var(--line);
          transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }
        .channel-card:hover .channel-card__icon {
          background: var(--accent); color: #FFF; border-color: var(--accent);
        }
        .channel-card__body { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; }
        .channel-card__top { display: flex; align-items: center; gap: 8px; }
        .channel-card__code { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; font-weight: 600; color: var(--accent); }
        .channel-card__label { font-size: 11px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-dim); }
        .channel-card__value { font-size: 14.5px; font-weight: 600; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .channel-card__arrow { font-size: 14px; color: var(--ink-dim); transition: transform 0.25s ease, color 0.25s ease; }
        .channel-card:hover .channel-card__arrow { transform: translateX(4px); color: var(--accent); }

        /* ---------- REDES SOCIALES ---------- */
        .social-list { display: flex; flex-direction: column; gap: 10px; }
        .social-card {
          display: flex; align-items: center; gap: 14px;
          background: var(--surface); border: 1px solid var(--line); border-radius: 6px;
          padding: 12px 18px; text-decoration: none; color: inherit;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .social-card:hover {
          background: var(--dark); border-color: var(--dark); color: var(--dark-ink);
        }
        .social-card__icon {
          width: 36px; height: 36px; border-radius: 4px;
          background: var(--surface-alt); border: 1px solid var(--line);
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; color: var(--ink);
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .social-card:hover .social-card__icon {
          background: rgba(255,255,255,0.1); border-color: transparent; color: #FFF;
        }
        .social-card__text { display: flex; align-items: baseline; gap: 10px; flex: 1; }
        .social-card__code { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; color: var(--ink-dim); }
        .social-card:hover .social-card__code { color: rgba(255,255,255,0.4); }
        .social-card__label { font-size: 13.5px; font-weight: 600; }
        .social-card__handle { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--ink-dim); margin-left: auto; }
        .social-card:hover .social-card__handle { color: rgba(255,255,255,0.65); }
        .social-card__action { font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: var(--ink-dim); transition: transform 0.25s ease, color 0.25s ease; }
        .social-card:hover .social-card__action { transform: translateX(3px); color: var(--accent); }

        /* ---------- CONSOLA TERMINAL (CTA) ---------- */
        .contact-console {
          margin-top: 4px; padding: 22px 24px;
          background: var(--dark); color: var(--dark-ink);
          border: 1px solid rgba(255,255,255,0.08); border-radius: 6px;
          box-shadow: 0 16px 32px rgba(14,20,23,0.12);
        }
        .contact-console__prompt { font-family: 'IBM Plex Mono', monospace; font-size: 13.5px; color: var(--accent); margin: 0 0 8px; }
        .contact-cursor { display: inline-block; width: 8px; margin-left: 2px; animation: consoleBlink 1.1s step-end infinite; }
        @keyframes consoleBlink { 50% { opacity: 0; } }
        .contact-console__desc { margin: 0; font-size: 13px; line-height: 1.6; color: rgba(235,240,242,0.65); font-family: 'IBM Plex Mono', monospace; }

        /* ---------- ACCESIBILIDAD ---------- */
        .channel-card:focus-visible, .social-card:focus-visible {
          outline: 2px solid var(--accent); outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .contact-cursor { animation: none !important; }
          .profile-plate, .channel-card, .social-card, .channel-card__arrow { transition: none !important; }
        }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr; gap: 28px; }
          .profile-plate__image-wrap { height: 220px; }
        }
        @media (max-width: 640px) {
          .contact-main { padding: 48px 16px 64px; }
          .contact-hero { margin-bottom: 40px; gap: 14px; }
          .profile-plate__bracket, .channel-card__bracket { display: none; }
          .social-card__text { flex-wrap: wrap; gap: 6px; }
          .social-card__handle { margin-left: 0; width: 100%; }
        }
      `}</style>
    </Layout>
  );
};

export default Contact;