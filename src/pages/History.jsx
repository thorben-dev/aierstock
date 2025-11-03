// src/pages/Geschichte.jsx
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import HeroBg from "../assets/history/samuele-errico-piccarini-FMbWFDiVRPs-unsplash 1 (3).svg";
import TimelineZigzag from "../components/Timeline"; // ✅ neu

export default function GeschichtePage() {
    const [y, setY] = useState(0);
    const [inView, setInView] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        let raf = 0;
        const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setY(window.scrollY || 0)); };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
    }, []);

    useEffect(() => {
        const io = new IntersectionObserver((ents) => ents.forEach((e) => e.isIntersecting && setInView(true)), { threshold: 0.18 });
        if (ref.current) io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    const bgParallax = Math.min(y * 0.18, 140);
    const shadeParallax = Math.min(y * 0.10, 80);
    const contentParallax = Math.min(y * 0.08, 40);

    const CY = new Date().getFullYear();

    const items = [
        {
            year: 2018,
            title: "Der Start",
            text: "Erste Kamera, erste Jobs: Events im Freundeskreis, Learning by Doing und Nächte im Schnitt.",
        },
        {
            year: 2019,
            title: "Level Up",
            text: "Erstes Setup-Upgrade, Corporate-Kontakte, klarere Positionierung auf Event & Social Content.",
        },
        {
            year: 2020,
            title: "Remote & Reels",
            text: "Pandemie, aber kein Stillstand: Remote-Workflows, Live-Streaming und Social-Reels gewinnen an Fahrt.",
        },
        {
            year: 2021,
            title: "Marke schärfen",
            text: "Brand-Refresh, feste Pakete, mehr Retainer-Kunden. Prozesse werden skalierbar.",
        },
        {
            year: 2022,
            title: "Mehr Bandbreite",
            text: "Drohne, Gimbals, Multicam-Setups. Von Aftermovies bis Imagefilm mit nahtloser Post.",
        },
        {
            year: 2023,
            title: "Team & Partner",
            text: "Crew-Aufbau, verlässliches Netzwerk. Foto, Film, Social – alles aus einer Hand.",
        },
        {
            year: 2024,
            title: "Full Service",
            text: "Strategie + Produktion + Distribution: Content, der performt – mit Reporting & Iteration.",
        },
        {
            year: CY,
            title: "Heute",
            text: "Media Group Mindset: größere Produktionen, Campaign Assets & Social Ops für Marken, die wachsen wollen.",
            highlight: true,
        },
    ];

    return (
        <>
            <Hero>
                <Bg
                    src={HeroBg}
                    alt=""
                    aria-hidden="true"
                    style={{ transform: `translate3d(0, ${-bgParallax}px, 0) scale(1.04)` }}
                />
                <Shade style={{ transform: `translate3d(0, ${-shadeParallax}px, 0)` }} />
                <Inner style={{ transform: `translate3d(0, ${-contentParallax}px, 0)` }}>
                    <Content>
                        <Eyebrow>Unsere Geschichte</Eyebrow>
                        <Title>Von der Idee zur Media&nbsp;Group.</Title>
                        <Sub>
                            2018 ging’s los. Heute liefern wir skalierbaren Content – Film, Foto & Social – mit
                            einem Team, das liebt, was es tut.
                        </Sub>
                    </Content>
                </Inner>
            </Hero>

            <Section ref={ref} data-in={inView ? "" : undefined}>
                <Intro>
                    <h3>Meilensteine</h3>
                    <p>Zickzack von oben nach unten – fahre über die Jahre und die Story fährt seitlich heraus.</p>
                </Intro>

                {/* ✅ Vertikale Zickzack-Timeline */}
                <TimelineZigzag items={items} />
            </Section>
        </>
    );
}

/* ---------- styled ---------- */
const HEADER_H = 92;
const Hero = styled.section`
    position: relative;
    height: clamp(560px, 70vh, 820px);
    display: flex; align-items: center; justify-content: center;
    padding-top: ${HEADER_H}px; overflow: hidden;
`;
const Bg = styled.img`
    position: absolute; inset: 0; width: 100%; height: 110%;
    object-fit: cover; filter: grayscale(100%);
    will-change: transform; transition: transform .2s ease-out; z-index: 0;
`;
const Shade = styled.div`
    position: absolute; inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.88) 100%);
    will-change: transform; transition: transform .2s ease-out; z-index: 1;
`;
const Inner = styled.div`
    position: relative; z-index: 2; width: 100%; max-width: ${({ theme }) => theme.container.max};
    padding: 0 ${({ theme }) => theme.container.gutter};
    text-align: center; display: flex; align-items: center; justify-content: center;
    will-change: transform; transition: transform .2s ease-out;
`;
const Content = styled.div`
    display: flex; flex-direction: column; align-items: center; gap: ${({ theme }) => theme.spacing(2)};
    max-width: 780px;
`;
const Eyebrow = styled.div`
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: .14em; text-transform: uppercase; color: ${({ theme }) => theme.colors.primary};
`;
const Title = styled.h1`
    margin: 0; font-family: ${({ theme }) => theme.fonts.heading};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: ${({ theme }) => theme.lineHeights.h};
    font-size: clamp(36px, 6vw, 64px); color: ${({ theme }) => theme.colors.white};
`;
const Sub = styled.p`
    margin: 0; max-width: 680px; color: ${({ theme }) => theme.utils.alpha("#fff", 0.75)};
    font-size: clamp(16px, 2vw, 20px);
`;
const Section = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(14)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    color: ${({ theme }) => theme.colors.text};
    opacity: 0; transform: translate3d(0,22px,0);
    transition: opacity .6s ease, transform .6s ease;
    &[data-in]{ opacity:1; transform: translate3d(0,0,0); }
    @media (prefers-reduced-motion: reduce){ transition:none; transform:none; opacity:1; }
`;
const Intro = styled.div`
    text-align: center; margin-bottom: ${({ theme }) => theme.spacing(6)};
    display: grid; gap: ${({ theme }) => theme.spacing(2)};
    h3{ margin:0; color: ${({ theme }) => theme.colors.white};
        font-size: ${({ theme }) => theme.fontSizes.h3};
        font-family: ${({ theme }) => theme.fonts.heading};
        letter-spacing: ${({ theme }) => theme.letterSpacings.wide}; }
    p{ margin:0 auto; max-width: 640px; color: ${({ theme }) => theme.colors.textMuted}; }
`;
