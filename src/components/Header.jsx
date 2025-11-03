// src/components/Header.js
import React, { useEffect, useState, useCallback, useRef } from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import LogoSrc from "../Logo.svg";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const lastY = useRef(0);

    const closeMenu = useCallback(() => setOpen(false), []);
    const toggleMenu = useCallback(() => setOpen(v => !v), []);

    // ESC zum Schließen & Body-Scroll locken, wenn Drawer offen
    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape") closeMenu(); };
        document.addEventListener("keydown", onKey, { passive: true });

        if (open) {
            const prev = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            return () => {
                document.body.style.overflow = prev;
                document.removeEventListener("keydown", onKey);
            };
        }
        return () => document.removeEventListener("keydown", onKey);
    }, [open, closeMenu]);

    // Scrollrichtung erkennen → Header ein-/ausblenden
    useEffect(() => {
        const DELTA = 8;           // minimale Bewegung, um zu reagieren
        const HIDE_AFTER = 120;    // erst nach 120px scrollen ausblenden

        const onScroll = () => {
            const y = window.scrollY || 0;
            setScrolled(y > 6);

            const diff = y - lastY.current;
            const goingDown = diff > DELTA;
            const goingUp = diff < -DELTA;

            if (!open) {
                if (goingDown && y > HIDE_AFTER) setHidden(true);
                else if (goingUp || y <= HIDE_AFTER) setHidden(false);
            }

            lastY.current = y;
        };

        // initial
        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [open]);

    const actuallyHidden = !open && hidden;

    return (
        <HeaderBar $hidden={actuallyHidden} $scrolled={scrolled}>
            <Container>
                <Brand to="/" aria-label="Startseite">
                    <img src={LogoSrc} alt="TaurusMedia Logo" />
                </Brand>

                {/* Desktop-Navigation */}
                <NavDesk>
                    <NavItem to="/" end>Startseite</NavItem>
                    <NavItem to="/leistungen">Leistungen</NavItem>
                    <NavItem to="/team">Team</NavItem>
                    <NavItem to="/geschichte">Geschichte</NavItem>
                    <NavItem to="/academy">Academy</NavItem>
                    <NavItem to="/kontakt">Kontakt</NavItem>
                </NavDesk>

                {/* Mobile Toggle */}
                <BurgerBtn
                    type="button"
                    aria-label={open ? "Menü schließen" : "Menü öffnen"}
                    aria-controls="mobile-menu"
                    aria-expanded={open}
                    onClick={toggleMenu}
                >
                    {open ? (
                        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M18.3 5.7a1 1 0 0 1 0 1.4L13.4 12l4.9 4.9a1 1 0 1 1-1.4 1.4L12 13.4l-4.9 4.9a1 1 0 0 1-1.4-1.4L10.6 12 5.7 7.1A1 1 0 0 1 7.1 5.7L12 10.6l4.9-4.9a1 1 0 0 1 1.4 0z"/>
                        </svg>
                    ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/>
                        </svg>
                    )}
                </BurgerBtn>
            </Container>

            {/* Mobile Drawer + Overlay */}
            <Overlay $show={open} onClick={closeMenu} />
            <MobileMenu id="mobile-menu" $open={open} role="dialog" aria-modal="true">
                <MobileInner>
                    <MobileBrand>
                        <img src={LogoSrc} alt="TaurusMedia Logo" />
                    </MobileBrand>
                    <MobileNav>
                        <MobileItem to="/" end onClick={closeMenu}>Startseite</MobileItem>
                        <MobileItem to="/leistungen" onClick={closeMenu}>Leistungen</MobileItem>
                        <MobileItem to="/team" onClick={closeMenu}>Team</MobileItem>
                        <MobileItem to="/geschichte" onClick={closeMenu}>Geschichte</MobileItem>
                        <MobileItem to="/kontakt" onClick={closeMenu}>Kontakt</MobileItem>
                    </MobileNav>
                </MobileInner>
            </MobileMenu>
        </HeaderBar>
    );
}

/* ---------- styled ---------- */

const HeaderBar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 9999;
  pointer-events: none; /* wir aktivieren nur für Inhalte */

  /* Hintergrund erst beim Scrollen leicht sichtbar */
  background: ${({ $scrolled }) =>
    $scrolled
        ? "rgba(0,0,0,0.28)"
        : "transparent"};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? "blur(6px)" : "none")};
  -webkit-backdrop-filter: ${({ $scrolled }) => ($scrolled ? "blur(6px)" : "none")};

  /* Hide/Show Animation */
  transform: translateY(${({ $hidden }) => ($hidden ? "-120%" : "0%")});
  transition:
    transform .35s ease,
    background .25s ease,
    backdrop-filter .25s ease;

  /* feine Border unten, nur wenn gescrolled */
  box-shadow: ${({ $scrolled }) => ($scrolled ? "0 1px 0 rgba(255,255,255,0.08) inset" : "none")};
`;

const Container = styled.div`
    pointer-events: auto;
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.container.gutter};
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 150px;

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        height: 150px;
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        height: 80px;
    }
`;

const Brand = styled(NavLink)`
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing(2)};
    text-decoration: none;

    img {
        padding-top: 110px;
        height: 400px;
        width: auto;
        display: block;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        img { height: 250px; }
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        img { height: 250px; }
    }
`;

const NavDesk = styled.nav`
    display: flex;
    gap: ${({ theme }) => theme.spacing(6)};

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        gap: ${({ theme }) => theme.spacing(5)};
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        display: none;
    }
`;

const NavItem = styled(NavLink)`
    position: relative;
    font-size: ${({ theme }) => theme.fontSizes.md};
    color: ${({ theme }) => theme.colors.textMuted};
    text-decoration: none;
    padding: 6px 0;
    transition: color .2s ease;

    &.active, &:hover { color: ${({ theme }) => theme.colors.white}; }
    &.active::after, &:hover::after {
        content: "";
        position: absolute;
        left: 0; right: 0; bottom: -8px;
        height: 3px;
        background: ${({ theme }) => theme.colors.primary};
        border-radius: 2px;
    }
`;

const BurgerBtn = styled.button`
    pointer-events: auto;
    display: none;
    align-items: center;
    justify-content: center;
    height: 44px;
    width: 44px;
    border-radius: 10px;
    background: rgba(0,0,0,0.25);
    border: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.white};
    cursor: pointer;
    transition: transform .15s ease, background .2s ease;

    &:hover { transform: scale(1.04); background: rgba(0,0,0,0.35); }
    &:active { transform: scale(0.98); }
    &:focus-visible { outline: none; box-shadow: ${({ theme }) => theme.shadows.focus}; }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        display: inline-flex;
    }
`;

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 9998;
    background: rgba(0,0,0,0.4);
    opacity: ${({ $show }) => ($show ? 1 : 0)};
    pointer-events: ${({ $show }) => ($show ? "auto" : "none")};
    transition: opacity .2s ease;
`;

const MobileMenu = styled.aside`
    position: fixed;
    top: 0; right: 0; bottom: 0;
    z-index: 9999;
    width: min(84vw, 360px);
    background: ${({ theme }) => theme.colors.surface};
    border-left: 1px solid ${({ theme }) => theme.colors.border};
    transform: translateX(${({ $open }) => ($open ? "0%" : "100%")});
    transition: transform .25s ease;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px rgba(0,0,0,0.45);

    @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
        display: none;
    }
`;

const MobileInner = styled.div`
    display: flex;
    flex-direction: column;
    padding: ${({ theme }) => theme.spacing(6)} ${({ theme }) => theme.spacing(5)};
    gap: ${({ theme }) => theme.spacing(4)};
`;

const MobileBrand = styled.div`
    display: flex;
    align-items: center;
    img { height: 48px; width: auto; }
`;

const MobileNav = styled.nav`
    display: grid;
    gap: ${({ theme }) => theme.spacing(3)};
    margin-top: ${({ theme }) => theme.spacing(2)};
`;

const MobileItem = styled(NavLink)`
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.white};
    text-decoration: none;
    padding: ${({ theme }) => theme.spacing(2)} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    &.active { color: ${({ theme }) => theme.colors.primary}; }
`;
