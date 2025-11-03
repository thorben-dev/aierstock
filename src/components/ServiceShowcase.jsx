// src/components/ServicesShowcase.jsx
import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { ArrowUpRight } from "lucide-react";

/* Assets */
import filmImg from "../assets/services/serviceShowcase/film.svg";
import fotoImg from "../assets/services/serviceShowcase/photo.svg";
import marketingImg from "../assets/services/serviceShowcase/marketing.svg";
import eventsImg from "../assets/services/serviceShowcase/event.svg";

const SERVICES = [
    {
        id: "film",
        title: "Film",
        image: filmImg,
        blurb:
            "Cinematic Storytelling mit Fokus auf Emotion, Tempo und Bildsprache. Von der Konzeption über Dreh bis Color Grading – alles aus einer Hand.",
        cta: { label: "Learn More", href: "/leistungen#film" },
    },
    {
        id: "foto",
        title: "Foto",
        image: fotoImg,
        blurb:
            "Authentische, gestochen scharfe Aufnahmen – Events, Portraits, Reportage. Wir fangen echte Momente und Markenästhetik konsistent ein.",
        cta: { label: "Learn More", href: "/leistungen#foto" },
    },
    {
        id: "marketing",
        title: "Marketing",
        image: marketingImg,
        blurb:
            "Content-Strategie, Social Media Management & Paid – damit eure Inhalte gesehen werden. Funnel-ready Creatives inklusive Performance-Setup.",
        cta: { label: "Learn More", href: "/leistungen#marketing" },
    },
    {
        id: "events",
        title: "Events",
        image: eventsImg,
        blurb:
            "Full-Service Eventbegleitung: Live-Coverage, Reels in Echtzeit, Recap-Filme & Fotostrecken – damit der Tag weiterlebt und verkauft.",
        cta: { label: "Learn More", href: "/leistungen#events" },
    },
];

export default function ServicesShowcase({ initial = "marketing" }) {
    const [active, setActive] = useState(initial);
    const listRef = useRef(null);
    const wrapRef = useRef(null);
    const [inView, setInView] = useState(false);

    const idx = SERVICES.findIndex((s) => s.id === active);
    const activeService = SERVICES[idx] ?? SERVICES[0];

    // Section-Reveal
    useEffect(() => {
        const node = wrapRef.current;
        if (!node) return;
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
            { threshold: 0.18 }
        );
        io.observe(node);
        return () => io.disconnect();
    }, []);

    // Keyboard-Navigation (←/→)
    useEffect(() => {
        const onKey = (e) => {
            if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            const next = (idx + dir + SERVICES.length) % SERVICES.length;
            setActive(SERVICES[next].id);
            const el = listRef.current?.querySelector(`[data-id='${SERVICES[next].id}']`);
            el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [idx]);

    // Hover-Tilt: setze CSS-Variablen auf Basis Mausposition
    const handleMove = (e) => {
        const t = e.currentTarget;
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.style.setProperty("--rx", `${-(py * 4)}deg`);
        t.style.setProperty("--ry", `${px * 6}deg`);
        t.style.setProperty("--tilt", `perspective(900px) rotateX(var(--rx)) rotateY(var(--ry))`);
    };
    const handleLeave = (e) => {
        const t = e.currentTarget;
        t.style.setProperty("--rx", `0deg`);
        t.style.setProperty("--ry", `0deg`);
        t.style.setProperty("--tilt", `perspective(900px) rotateX(0) rotateY(0)`);
    };

    return (
        <Wrap ref={wrapRef} data-in={inView ? "" : undefined}>
            <Header>
                <Eyebrow>WHAT WE OFFER</Eyebrow>
                <Title>Our Services</Title>
            </Header>

            <Tiles ref={listRef} role="tablist" aria-label="Services" data-active={active}>
                {SERVICES.map((s) => {
                    const isActive = s.id === active;
                    return (
                        <Tile
                            role="tab"
                            aria-selected={isActive}
                            tabIndex={isActive ? 0 : -1}
                            key={s.id}
                            data-id={s.id}
                            data-active={isActive || undefined}
                            onClick={() => setActive(s.id)}
                            onMouseMove={handleMove}
                            onMouseLeave={handleLeave}
                        >
                            <TileTitle>{s.title}</TileTitle>

                            {/* Rotes Panel */}
                            <ActiveFrame aria-hidden="true" data-active={isActive || undefined} />

                            {/* Bild */}
                            <Thumb data-active={isActive || undefined} style={{ transform: "var(--tilt)" }}>
                                <img src={s.image} alt="" aria-hidden="true" />
                            </Thumb>

                            {/* CTA */}
                            <CtaBar data-active={isActive || undefined}>
                                <Cta href={s.cta.href}>
                                    {s.cta.label} <ArrowUpRight size={14} />
                                </Cta>
                            </CtaBar>
                        </Tile>
                    );
                })}
            </Tiles>

            <Details role="tabpanel" aria-live="polite">
                <DetailsCard key={activeService.id}>
                    <h4>{activeService.title}</h4>
                    <p>{activeService.blurb}</p>
                </DetailsCard>
            </Details>
        </Wrap>
    );
}

/* =================== Styles =================== */
const Wrap = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(12)};
    padding: 0 ${({ theme }) => theme.container.gutter};

    opacity: 0;
    transform: translate3d(0, 22px, 0);
    transition: opacity .6s ease, transform .6s ease;
    &[data-in] { opacity: 1; transform: translate3d(0, 0, 0); }

    @media (prefers-reduced-motion: reduce) {
        transition: none; transform: none; opacity: 1;
    }
`;

const Header = styled.div`
    position: relative;
    z-index: 5;            /* bleibt über dem Panel sichtbar */
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing(5)};
`;
const Eyebrow = styled.div`
    font-size: 12px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.utils.alpha("#fff", 0.65)};
    margin-bottom: 6px;
`;
const Title = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.colors.white};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(28px, 4.2vw, 40px);
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
`;

/* ---------- Tile Row ---------- */
const Tiles = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing(3)};
    padding-bottom: 110px; /* MEHR SPACE für roten Rahmen + CTA */

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        display: grid;
        grid-auto-flow: column;
        grid-template-columns: unset;
        grid-auto-columns: minmax(240px, 1fr);
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 96px;

        &::-webkit-scrollbar { height: 8px; }
        &::-webkit-scrollbar-thumb { background: rgba(255,255,255,.15); border-radius: 8px; }
    }
`;

const Tile = styled.button`
    position: relative;
    border: 0; padding: 0; background: transparent; cursor: pointer; outline: none;
    border-radius: 20px; scroll-snap-align: center;

    /* Lift + subtile Schatten beim Hover */
    transition: transform .18s ease, box-shadow .2s ease, filter .2s ease;
    &:hover { transform: translateY(-2px); }

    &:focus-visible {
        box-shadow: 0 0 0 3px ${({ theme }) => theme.utils.alpha(theme.colors.primary, .45)};
        border-radius: 22px;
    }
`;

const TileTitle = styled.div`
  position: relative;
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
  font-weight: 600;
  margin-bottom: 12px;
  font-size: clamp(14px, 2.2vw, 18px);
  z-index: 3;  /* bleibt sichtbar, auch wenn Panel aktiv */
`;

/* Rotes Auswahl-Panel mit Scale/Fade-Effekt */
const ActiveFrame = styled.div`
    position: absolute;
    top: -14px; left: -14px; right: -14px; bottom: -76px;
    border-radius: 20px;
    background: #DB323E;
    box-shadow: 0 20px 40px rgba(219, 50, 62, 0.35);
    opacity: 0; transform: translateY(6px) scale(.98);
    transition: opacity .22s ease, transform .22s cubic-bezier(.22,.8,.2,1);
    z-index: 0;

    &[data-active] { opacity: 1; transform: translateY(0) scale(1); }
`;

const Thumb = styled.div`
  position: relative;
  height: 260px;
  border-radius: 16px;
  overflow: hidden;
  z-index: 1;
  background: #111;
  transform-style: preserve-3d;
  will-change: transform;

  img {
    width: 100%; height: 100%; object-fit: cover;
    filter: grayscale(100%) contrast(1);
    transition: filter .2s ease, transform .2s ease;
    transform: translateZ(0);
  }

  &[data-active] img {
    filter: grayscale(80%) contrast(1.05);
    transform: translateZ(8px) scale(1.01);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) { height: 210px; }
`;

/* CTA-Bar unten */
const CtaBar = styled.div`
    position: absolute; left: 0; right: 0; bottom: -62px;
    height: 56px; display: grid; place-items: center;
    opacity: 0; transform: translateY(8px);
    transition: opacity .22s ease, transform .22s cubic-bezier(.22,.8,.2,1);
    z-index: 2;

    &[data-active] { opacity: 1; transform: translateY(0); }
`;

const Cta = styled.a`
    display: inline-flex; align-items: center; gap: 8px;
    height: 42px; padding: 0 16px; border-radius: 12px;
    font-size: 13px; color: #fff; text-decoration: none;
    background: ${({ theme }) => theme.gradients.primaryFooter};
    border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .16)};
    box-shadow: 0 10px 22px rgba(0,0,0,.35);
    transition: transform .15s ease, box-shadow .2s ease;
    &:hover { transform: translateY(-1px); box-shadow: 0 14px 38px rgba(0,0,0,.45); }
`;

/* Beschreibung */
const Details = styled.div`
    margin-top: ${({ theme }) => theme.spacing(5)};
    display: grid; place-items: center;
`;

const DetailsCard = styled.div`
    width: 100%; max-width: 840px;
    padding: ${({ theme }) => theme.spacing(4)};
    border-radius: 16px;
    background: rgba(20,20,20,.5);
    border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .08)};
    box-shadow: 0 16px 40px rgba(0,0,0,.35);
    text-align: center;

    h4 {
        margin: 0 0 8px 0;
        font-size: clamp(18px, 2.4vw, 22px);
        color: ${({ theme }) => theme.colors.white};
        font-family: ${({ theme }) => theme.fonts.heading};
        letter-spacing: ${({ theme }) => theme.letterSpacings.mid};
    }
    p {
        margin: 0; color: ${({ theme }) => theme.colors.textMuted};
        font-size: 15px; line-height: 1.6;
    }
`;
