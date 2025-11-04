// src/pages/Leistungen.jsx
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import ContactForm from "../components/ContactForm";
import ServicesShowcase from "../components/ServiceShowcase"; // ✅ neu
import HeroBg from "../assets/services/hero/heroService.svg";
import PartnersMarquee from "../components/PartnerMarquee";
import WorkShowcase from "../components/WorkShowcase";
import Offerings from "../components/Offerings";

export default function LeistungenPage() {
    const [y, setY] = useState(0);                 // scrollY für Parallax
    const formRef = useRef(null);
    const [formIn, setFormIn] = useState(false);   // reveal state

    // Parallax (rAF-throttled)
    useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => setY(window.scrollY || 0));
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    // Reveal für Formular
    useEffect(() => {
        const node = formRef.current;
        if (!node) return;
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setFormIn(true)),
            { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
        );
        io.observe(node);
        return () => io.disconnect();
    }, []);

    // Parallax-Faktoren (leicht, cineastisch)
    const bgParallax = Math.min(y * 0.18, 140);     // px
    const shadeParallax = Math.min(y * 0.10, 80);   // px
    const contentParallax = Math.min(y * 0.08, 40); // px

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
                        <Eyebrow>Leistungen</Eyebrow>
                        <Title>Genau Richtig.</Title>
                        <Sub>
                            Vom Einzel-Shooting über Social Media Management, bis hin zur Eventbegleitung.
                            Wir setzen eure Visionen professionell um – vom ersten bis zum letzten Moment!
                        </Sub>
                    </Content>
                </Inner>
            </Hero>

            <FormSection>
                <FormContainer
                    ref={formRef}
                    data-in={formIn ? "" : undefined}
                >
                    <ContactForm />
                </FormContainer>
            </FormSection>

            {/* ✅ Services-Showcase wie im Screenshot */}
            <ServicesShowcase initial="marketing" />
            <PartnersMarquee />
            <WorkShowcase />
            <Offerings />
        </>
    );
}

/* ---------- styled ---------- */
const HEADER_H = 92;

const Hero = styled.section`
    position: relative;
    height: clamp(560px, 70vh, 820px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: ${HEADER_H}px;
    overflow: hidden;
`;

/* Hero ist Above-the-Fold: hohe Priorität + async Decoding
   -> schnellere LCP ohne Lazy-Blocker */
const Bg = styled.img.attrs({
    loading: "eager",
    decoding: "async",
    fetchpriority: "high",
    sizes: "100vw",
})`
    position: absolute; inset: 0;
    width: 100%; height: 110%;
    object-fit: cover;
    filter: grayscale(100%);
    will-change: transform;
    transition: transform .2s ease-out;
    z-index: 0;
`;

const Shade = styled.div`
    position: absolute; inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.88) 100%);
    will-change: transform;
    transition: transform .2s ease-out;
    z-index: 1;
`;

const Inner = styled.div`
    position: relative; z-index: 2;
    width: 100%; max-width: ${({ theme }) => theme.container.max};
    padding: 0 ${({ theme }) => theme.container.gutter};
    text-align: center;
    display: flex; align-items: center; justify-content: center;
    will-change: transform;
    transition: transform .2s ease-out;
`;

const Content = styled.div`
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: ${({ theme }) => theme.spacing(2)};
    max-width: 780px;
`;

const Eyebrow = styled.div`
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: .14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.h1`
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: ${({ theme }) => theme.lineHeights.h};
    font-size: clamp(36px, 6vw, 64px);
    color: ${({ theme }) => theme.colors.white};
`;

const Sub = styled.p`
    margin: 0;
    max-width: 680px;
    color: ${({ theme }) => theme.utils.alpha("#fff", 0.75)};
    font-size: clamp(16px, 2vw, 20px);
`;

/* ===== Formular-Section (Reveal) ===== */
const FormSection = styled.section`
    position: relative;
    z-index: 3;
    width: 100%;
    display: flex; justify-content: center;
    background: linear-gradient(180deg, rgba(0,0,0,.96) 0%, rgba(10,10,10,1) 100%);
    margin-top: -120px;
    padding-top: 140px;
    padding-bottom: ${({ theme }) => theme.spacing(10)};

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        margin-top: -80px; padding-top: 100px;
    }
`;

const FormContainer = styled.div`
    width: 100%;
    max-width: ${({ theme }) => theme.container.max};
    padding: 0 ${({ theme }) => theme.container.gutter};
    display: flex; justify-content: center;

    /* Reveal-Animation (IntersectionObserver toggelt data-in) */
    opacity: 0;
    transform: translate3d(0, 28px, 0);
    transition: opacity .6s ease, transform .6s ease;
    &[data-in] {
        opacity: 1;
        transform: translate3d(0, 0, 0);
    }

    /* Motion-Reduce: Animationen minimieren */
    @media (prefers-reduced-motion: reduce) {
        transition: none;
        transform: none;
        opacity: 1;
    }

    form { width: 100%; }
`;

const Section = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(14)};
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
