import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

import heroA from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807517 1.svg";
import heroB from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807695 1.svg";
import heroC from "../assets/services/hero/heroService.svg";

import FounderSection from "../components/Founder";
import TeamMembers from "../components/TeamMembers"; // ✅ neu

const DEFAULT_SLIDES = [heroA, heroB, heroC];

export default function TeamPage({ slides = DEFAULT_SLIDES }) {
    return (
        <>
            <TeamHero slides={slides} />

            {/* ✅ Über den Gründer: Tim Aierstock */}
            <FounderSection />

            <TeamMembers />
        </>
    );
}

/* =================== Hero mit Diashow =================== */
function TeamHero({ slides = DEFAULT_SLIDES, interval = 6000, pauseOnHover = false }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (slides.length <= 1) return;
        if (paused) return;

        const id = setInterval(() => {
            setIndex((i) => (i + 1) % slides.length);
        }, interval);

        return () => clearInterval(id);
    }, [slides.length, interval, paused]);

    return (
        <HeroWrap
            onMouseEnter={() => pauseOnHover && setPaused(true)}
            onMouseLeave={() => pauseOnHover && setPaused(false)}
        >
            {slides.map((src, i) => (
                <BgImage
                    key={i}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    $active={i === index}
                    $eager={i === 0}                // Erste Slide = LCP: eager + high priority
                    sizes="100vw"
                />
            ))}
            <Overlay />
            <Inner>
                <Title>Unser Team</Title>
                <Sub>
                    Leidenschaftlich. Kreativ. Echt.
                    <br />
                    Lerne die Menschen hinter Taurox Media kennen.
                </Sub>
            </Inner>
        </HeroWrap>
    );
}

/* =================== Styles =================== */
const HEADER_H = 92;

const fadeIn = keyframes`
    from { opacity: 0; }
    to   { opacity: 1; }
`;

const HeroWrap = styled.section`
    position: relative;
    height: 100dvh;
    min-height: 540px;
    display: grid;
    place-items: center;
    text-align: center;
    overflow: hidden;
    padding: 0 ${({ theme }) => theme.container.gutter};
`;

/* Native Lazy-Loading + async Decoding
   Erste Slide: eager + fetchpriority=high */
const BgImage = styled.img.attrs(({ $eager }) => ({
    loading: $eager ? "eager" : "lazy",
    decoding: "async",
    fetchpriority: $eager ? "high" : "low",
}))`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: opacity 1.8s ease-in-out;
    animation: ${({ $active }) => $active && fadeIn} 1.8s ease;
    z-index: 0;
`;

const Overlay = styled.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.65));
    z-index: 1;
`;

const Inner = styled.div`
    position: relative;
    z-index: 2;
    max-width: 900px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${({ theme }) => theme.spacing(4)};
    padding-top: ${HEADER_H}px; /* Text nicht unter Header */
`;

const Title = styled.h1`
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(32px, 5vw, 48px);
    line-height: ${({ theme }) => theme.lineHeights.h};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    text-shadow: 0 3px 8px rgba(0,0,0,0.5);
`;

const Sub = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: clamp(15px, 2vw, 18px);
    line-height: ${({ theme }) => theme.lineHeights.body};
    max-width: 760px;
    text-shadow: 0 2px 6px rgba(0,0,0,0.4);
`;

/* =================== Placeholder-Section =================== */
const Section = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(12)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    color: ${({ theme }) => theme.colors.text};
    text-align: center;
`;

const SectionIntro = styled.div`
    display: grid;
    gap: ${({ theme }) => theme.spacing(2)};
    h3 {
        margin: 0;
        color: ${({ theme }) => theme.colors.white};
        font-size: ${({ theme }) => theme.fontSizes.h3};
        font-family: ${({ theme }) => theme.fonts.heading};
        letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    }
    p {
        margin: 0 auto;
        max-width: 600px;
        color: ${({ theme }) => theme.colors.textMuted};
    }
`;
