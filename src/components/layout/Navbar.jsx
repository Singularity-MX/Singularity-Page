import React, { useState } from "react";
import { Layout, Menu, Button, Grid, Drawer } from "antd";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";

const { Header } = Layout;
const { useBreakpoint } = Grid;

export const NAVBAR_HEIGHT = 64; // 👈 exportado para usarlo como padding-top en las páginas

const navItems = [
    { key: "", label: "Inicio" },
    { key: "about", label: "Nosotros" },
    { key: "projects", label: "Proyectos" },
    { key: "tools", label: "Herramientas" },
    { key: "allies", label: "Aliados" },
    { key: "contact", label: "Contacto" },
];

const Navbar = ({
    onNavigate = () => { },
    logoIcon,
    logoText,
    initialSelectedKey,
}) => {
    const screens = useBreakpoint();
    const isMobile = !screens.md;

    const [open, setOpen] = useState(false);
    const [selectedKey, setSelectedKey] = useState(initialSelectedKey);

    const handleClick = ({ key }) => {
        setSelectedKey(key);
        onNavigate(key);
        setOpen(false);
    };

    return (
        <>
            <Header
                className="lab-navbar"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile ? "center" : "space-between",
                    background: "#0B0F13",
                    padding: "0 16px",
                    width: "100%",
                    height: NAVBAR_HEIGHT,
                    zIndex: 1000,
                    userSelect: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
            >
                {/* LOGO */}
                <div
                    onClick={() => handleClick({ key: "home" })}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        cursor: "pointer",
                        marginLeft: isMobile ? 0 : 25,
                        position: isMobile ? "absolute" : "static",
                        left: isMobile ? "50%" : "auto",
                        transform: isMobile ? "translateX(-50%)" : "none",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center" }}>
                        {logoIcon}
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        {logoText}
                    </div>
                </div>

                {/* DESKTOP MENU */}
                {!isMobile && (
                    <Menu
                        mode="horizontal"
                        theme="dark"
                        onClick={handleClick}
                        selectedKeys={[selectedKey]}
                        className="lab-navbar__menu"
                        style={{
                            background: "transparent",
                            border: "none",
                            flex: 1,
                            justifyContent: "flex-end",
                        }}
                        items={navItems}
                    />
                )}

                {/* MOBILE HAMBURGER */}
                {isMobile && (
                    <Button
                        type="text"
                        className="lab-navbar__burger"
                        icon={<MenuOutlined style={{ color: "#F3F6F5", fontSize: 17 }} />}
                        onClick={() => setOpen(true)}
                        style={{
                            position: "absolute",
                            right: 16,
                            width: 38,
                            height: 38,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: 0,
                            borderRadius: 10,
                            border: "1px solid rgba(255,255,255,0.16)",
                            background: "rgba(255,255,255,0.04)",
                        }}
                    />
                )}
            </Header>

            {/* MOBILE DRAWER */}
            <Drawer
                placement="right"
                onClose={() => setOpen(false)}
                open={open}
                width="100vw"
                closable={false}
                styles={{
                    body: {
                        padding: 0,
                        background: "rgba(247, 249, 249, 0.94)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        position: "relative",
                    },
                }}
            >
                <div style={{ position: "absolute", top: 16, right: 16, zIndex: 10 }}>
                    <Button
                        type="text"
                        className="lab-navbar__close"
                        icon={<CloseOutlined style={{ fontSize: 15 }} />}
                        onClick={() => setOpen(false)}
                        style={{
                            width: 38,
                            height: 38,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: 0,
                            borderRadius: 10,
                            border: "1px solid rgba(11,17,20,0.14)",
                            background: "rgba(11,17,20,0.03)",
                        }}
                    />
                </div>

                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "100%",
                        maxWidth: 420,
                        padding: "0 24px",
                    }}
                >
                    <Menu
                        mode="vertical"
                        selectedKeys={[selectedKey]}
                        onClick={handleClick}
                        items={navItems}
                        className="lab-navbar__drawer-menu"
                        style={{
                            background: "transparent",
                            border: "none",
                            width: "100%",
                            textAlign: "center",
                        }}
                    />
                </div>
            </Drawer>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap');

                .lab-navbar {
                    --nav-bg: #0B0F13;
                    --nav-ink: #F3F6F5;
                    --nav-ink-dim: rgba(243,246,245,0.58);
                    --nav-line: rgba(255,255,255,0.14);
                    --nav-blue: #3AA0FF;
                }

                /* ---------- MENÚ DESKTOP ---------- */
                .lab-navbar__menu.ant-menu-horizontal { border-bottom: none !important; }
                .lab-navbar__menu .ant-menu-item {
                    font-family: 'IBM Plex Mono', monospace !important;
                    font-size: 12px !important;
                    font-weight: bold !important;
                    letter-spacing: 0.09em !important;
                    text-transform: uppercase !important;
                    color: var(--nav-ink-dim) !important;
                    top: 0 !important;
                    border-bottom: 2px solid transparent !important;
                    transition: color 0.2s ease, border-color 0.2s ease !important;
                }
                .lab-navbar__menu .ant-menu-item::after { display: none !important; content: none !important; }
                .lab-navbar__menu .ant-menu-item:hover {
                    color: var(--nav-ink) !important;
                    border-bottom: 2px solid rgba(58,160,255,0.4) !important;
                }
                .lab-navbar__menu .ant-menu-item-selected {
                    color: var(--nav-ink) !important;
                    background: transparent !important;
                    border-bottom: 3px solid var(--nav-blue) !important;
                }

                /* ---------- BOTÓN HAMBURGUESA ---------- */
                .lab-navbar__burger { transition: border-color 0.2s ease, background 0.2s ease !important; }
                .lab-navbar__burger:hover {
                    border-color: rgba(58,160,255,0.55) !important;
                    background: rgba(58,160,255,0.10) !important;
                }
                .lab-navbar__burger:focus-visible {
                    outline: 2px solid var(--nav-blue);
                    outline-offset: 2px;
                }

                /* ---------- BOTÓN CERRAR (DRAWER) ---------- */
                .lab-navbar__close { color: #0B1116 !important; transition: border-color 0.2s ease, background 0.2s ease !important; }
                .lab-navbar__close:hover {
                    border-color: rgba(11,114,185,0.5) !important;
                    background: rgba(11,114,185,0.08) !important;
                    color: #0B72B9 !important;
                }

                /* ---------- MENÚ MÓVIL (DRAWER) ---------- */
                .lab-navbar__drawer-menu .ant-menu-item {
                    font-family: 'IBM Plex Mono', monospace !important;
                    font-size: 19px !important;
                    letter-spacing: 0.04em !important;
                    text-transform: uppercase !important;
                    padding: 16px 0 !important;
                    margin: 0 !important;
                    display: flex !important;
                    justify-content: center !important;
                    align-items: center !important;
                    position: relative;
                    color: #0B1116 !important;
                    font-weight: 500;
                }
                .lab-navbar__drawer-menu .ant-menu-item:not(:last-child)::after {
                    content: "";
                    position: absolute;
                    bottom: 0;
                    left: 25%;
                    width: 50%;
                    height: 1px;
                    background-image: linear-gradient(90deg, rgba(11,17,20,0.18) 40%, transparent 0%);
                    background-size: 6px 1px;
                    background-repeat: repeat-x;
                }
                .lab-navbar__drawer-menu .ant-menu-item:hover {
                    color: #0B72B9 !important;
                    background: transparent !important;
                }
                .lab-navbar__drawer-menu .ant-menu-item-selected {
                    background: transparent !important;
                    color: #0B72B9 !important;
                }

                @media (prefers-reduced-motion: reduce) {
                    .lab-navbar__menu .ant-menu-item,
                    .lab-navbar__burger,
                    .lab-navbar__close {
                        transition: none !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Navbar;