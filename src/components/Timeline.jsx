// src/components/TimelineZigzag.jsx
import React, { useEffect, useRef, useMemo } from "react";
import styled, { keyframes, css } from "styled-components";

/**
 * Props:
 * items: Array<{ year: number|string; title?: string; text?: string; highlight?: boolean }>
 * Reihenfolge: chronologisch (oben -> unten)
 */
export default function TimelineZigzag({ items = [] }) {
    const listRef = useRef(null);

    // Scroll-Reveal (IntersectionObserver + Stagger per --d)
    useEffect(() => {
        const el = listRef.current;
        if (!el) return;
        const rows = Array.from(el.querySelectorAll("[data-row]"));
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) e.target.setAttribute("data-in", "");
                });
            },
            { rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
        );
        rows.forEach((r) => io.observe(r));
        return () => io.disconnect();
    }, []);

    return (
        <Wrap role="region" aria-label="Chronologische Timeline">
            <NeonBackdrop aria-hidden="true" />
            <Axis aria-hidden="true" />
            <List ref={listRef}>
                {items.map((it, i) => {
                    const leftSide = i % 2 === 0;
                    return (
                        <Row
                            key={it.year}
                            $left={leftSide}
                            data-row=""
                            style={{ "--d": `${i * 80}ms` }}
                        >
                            <Dot aria-hidden="true" />
                            <Card
                                $left={leftSide}
                                tabIndex={0}
                                data-highlight={it.highlight || undefined}
                                aria-label={`${it.year}: ${it.title || "Meilenstein"}`}
                                onMouseMove={(e) => {
                                    const t = e.currentTarget.getBoundingClientRect();
                                    const x = (e.clientX - t.left) / t.width;
                                    const y = (e.clientY - t.top) / t.height;
                                    e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
                                    e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
                                    e.currentTarget.style.setProperty("--mx", `${(x - 0.5) * 12}px`);
                                    e.currentTarget.style.setProperty("--my", `${(y - 0.5) * 12}px`);
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.setProperty("--rx", `0deg`);
                                    e.currentTarget.style.setProperty("--ry", `0deg`);
                                    e.currentTarget.style.setProperty("--mx", `0px`);
                                    e.currentTarget.style.setProperty("--my", `0px`);
                                }}
                            >
                                <Year>
                                    <span aria-hidden="true" className="ghost">{it.year}</span>
                                    <span className="solid">{it.year}</span>
                                </Year>

                                {/* LESBARKEIT FIRST – Reveal beim Scroll, danach statisch sichtbar */}
                                <Panel data-panel>
                                    <PanelInner>
                                        <Meta>{it.year}</Meta>
                                        <AnimatedTitle text={it.title || "Meilenstein"} />
                                        {it.text && <AnimatedParagraph text={it.text} />}
                                        <Shine aria-hidden="true" />
                                    </PanelInner>
                                </Panel>
                            </Card>
                        </Row>
                    );
                })}
            </List>
        </Wrap>
    );
}

/* ==================== Animated Text ==================== */
function AnimatedTitle({ text }) {
    const chars = useMemo(() => splitChars(text), [text]);
    return (
        <Title aria-label={text} data-animated>
            {chars.map((c, i) => (
                <Char key={i} style={{ "--i": i }}>{c === " " ? "\u00A0" : c}</Char>
            ))}
        </Title>
    );
}

function AnimatedParagraph({ text }) {
    const words = useMemo(() => splitWords(text), [text]);
    return (
        <Text data-animated>
            {words.map((w, wi) => (
                <Word key={wi} style={{ "--wi": wi }}>
                    {w.split("").map((c, ci) => (
                        <Mini key={ci} style={{ "--ci": ci }}>
                            {c === " " ? "\u00A0" : c}
                        </Mini>
                    ))}
                    <span style={{ display: "inline-block", width: 4 }} />
                </Word>
            ))}
        </Text>
    );
}

function splitChars(str) { return String(str).split(""); }
function splitWords(str) { return String(str).split(/(\s+)/).filter(Boolean); }

/* ==================== keyframes ==================== */
const pulse = keyframes`
    0%,100% { opacity:.5; filter: blur(14px); }
    50% { opacity:1; filter: blur(24px); }
`;
const particles = keyframes`
    0% { transform: translate(-50%,-50%) scale(.6); opacity:.7; }
    70% { opacity:1; }
    100% { transform: translate(-50%,-50%) scale(1.35); opacity:0; }
`;
const reveal = keyframes`
    0% { transform: translateY(18px) scale(.98) rotateX(-6deg); opacity:0; }
    60% { transform: translateY(-2px) scale(1.01) rotateX(0deg); opacity:1; }
    100% { transform: translateY(0) scale(1) rotateX(0deg); opacity:1; }
`;
const springOpen = keyframes`
    0% { transform: translateY(-6px) rotateX(-6deg); opacity:0; max-height:0; }
    60% { transform: translateY(4px) rotateX(0deg); opacity:1; }
    100% { transform: translateY(0) rotateX(0deg); opacity:1; max-height:260px; }
`;
const confetti = keyframes`
    0% { transform: translate(-50%,-50%) scale(.4) rotate(0deg); opacity:1; }
    100% { transform: translate(-50%,-120%) scale(1.1) rotate(45deg); opacity:0; }
`;

// Text-Enter
const charIn = keyframes`
    0% { transform: translate3d(0, 24px, 0) rotate(-6deg) skewX(-8deg) scale(.92); opacity: 0; filter: blur(3px); }
    60% { transform: translate3d(0, -2px, 0) rotate(0deg) skewX(0deg) scale(1.02); opacity: 1; filter: blur(0px); }
    100%{ transform: translate3d(0, 0, 0) scale(1); }
`;
const wordPop = keyframes`
    0% { transform: translateY(12px) scale(.98); opacity: 0; }
    50% { transform: translateY(-2px) scale(1.02); opacity: 1; }
    100%{ transform: translateY(0) scale(1); }
`;
const miniRise = keyframes`
    0% { transform: translateY(8px); opacity:0; }
    100%{ transform: translateY(0); opacity:1; }
`;
const shineSweep = keyframes`
    0% { mask-position: 140% 0; }
    100% { mask-position: -40% 0; }
`;

/* ==================== styled ==================== */
const Wrap = styled.div`
    position: relative;
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 16px;
    padding: 28px 18px;
    box-shadow: 0 16px 40px rgba(0,0,0,.32);
    overflow: hidden;
    perspective: 1200px;
    isolation: isolate;

    @media (prefers-reduced-motion: reduce) {
        * { animation: none !important; transition: none !important; }
    }
`;

/* Neon-Schimmer hinter der Achse */
const NeonBackdrop = styled.div`
    position: absolute; inset: 0; pointer-events: none;
    &::before{
        content:""; position:absolute; left:50%; top:0; bottom:0; width:220px;
        transform: translateX(-50%);
        background: radial-gradient(closest-side, ${({ theme }) => theme.utils.alpha("#DB323E", .18)} 0%, transparent 70%);
        filter: blur(28px);
        opacity:.65;
        animation: ${pulse} 3.6s ease-in-out infinite;
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        &::before{ left:20px; transform:none; width:140px; }
    }
`;

const Axis = styled.div`
    position: absolute;
    left: 50%; top: 0; bottom: 0;
    width: 2px;
    transform: translateX(-50%);
    background: linear-gradient(180deg,
    rgba(255,255,255,.06),
    rgba(255,255,255,.18),
    rgba(255,255,255,.06)
    );
    box-shadow: 0 0 18px ${({ theme }) => theme.utils.alpha("#DB323E", .25)};
    pointer-events: none;

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        left: 20px; transform: none;
    }
`;

const List = styled.ul`
    list-style: none;
    margin: 0; padding: 0;
    display: grid;
    gap: 32px;

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        gap: 20px;
    }
`;

const Row = styled.li`
    position: relative;
    min-height: 84px;
    opacity: 0;
    transform: translateY(18px) rotateX(-6deg);
    will-change: transform, opacity;

    /* Scroll-Reveal + Stagger */
    &[data-in]{
        animation: ${reveal} .7s cubic-bezier(.22,.8,.2,1) var(--d, 0ms) forwards;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        min-height: unset;
    }
`;

const Dot = styled.span`
    position: absolute; top: 10px; left: 50%;
    transform: translate(-50%, 0);
    width: 18px; height: 18px; border-radius: 50%;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: 0 6px 14px rgba(0,0,0,.35), 0 0 0 2px rgba(255,255,255,.08) inset;

    &::after{
        content:""; position:absolute; inset:3px; border-radius:50%;
        background: linear-gradient(180deg, #DB323E, #751B21);
        box-shadow: 0 0 0 2px rgba(255,255,255,.85) inset;
    }

    /* Partikel-Ring */
    &::before{
        content:""; position:absolute; left:50%; top:50%;
        width: 6px; height: 6px; border-radius: 50%;
        transform: translate(-50%,-50%);
        box-shadow:
                0 -18px 0 0 rgba(219,50,62,.45),
                16px -10px 0 0 rgba(219,50,62,.28),
                18px  10px 0 0 rgba(219,50,62,.32),
                0   18px 0 0 rgba(219,50,62,.22),
                -18px  0 0 0 rgba(219,50,62,.28);
        animation: ${particles} 2.8s ease-out infinite;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        left: 20px; transform: none;
    }
`;

const Card = styled.div`
    position: relative;
    width: calc(50% - 40px);
    margin-top: -10px;

    ${({ $left }) =>
            $left
                    ? ` margin-left: calc(50% - 6px);`
                    : ` margin-right: calc(50% - 6px); margin-left: auto; `}

    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    box-shadow: 0 24px 60px rgba(0,0,0,.28);
    color: ${({ theme }) => theme.colors.text};
    padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
    transition: box-shadow .25s ease, border-color .25s ease, transform .2s ease;

    /* 3D Tilt (via CSS Vars aus onMouseMove) + Magnet-Pull */
    transform:
            translate3d(var(--mx, 0px), var(--my, 0px), 0)
            rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    transform-style: preserve-3d;

    &:hover { box-shadow: 0 34px 90px rgba(0,0,0,.42); }

    /* Verbindungslinie zur Achse */
    &::before {
        content:"";
        position: absolute; top: 18px; width: 18px; height: 2px;
        background: ${({ theme }) => theme.utils.alpha("#fff", .14)};
        ${({ $left }) => ($left ? `left: -18px;` : `right: -18px;`)}
        transition: background .25s ease;
    }
    &:hover::before, &:focus-visible::before {
        background: ${({ theme }) => theme.colors.primary};
    }

    /* Confetti-Pop bei Highlight Hover */
    &[data-highlight]{
        border-color: ${({ theme }) => theme.colors.primary};
        box-shadow: 0 18px 48px rgba(219,50,62,.28);
    }
    &[data-highlight]:hover::after,
    &[data-highlight]:focus-visible::after{
        content:"";
        position:absolute; left:50%; top:0;
        width: 160px; height:160px; pointer-events:none;
        transform: translate(-50%,-50%);
        background:
                radial-gradient(circle at 30% 30%, #fff 0 2px, transparent 3px),
                radial-gradient(circle at 70% 60%, #DB323E 0 2px, transparent 3px),
                radial-gradient(circle at 50% 80%, #ffb703 0 2px, transparent 3px),
                radial-gradient(circle at 80% 20%, #31d0aa 0 2px, transparent 3px);
        filter: drop-shadow(0 4px 20px rgba(0,0,0,.35));
        animation: ${confetti} .9s cubic-bezier(.2,.8,.2,1) both;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        width: auto;
        margin: 8px 0 0 44px;
    }
`;

const Year = styled.div`
    position: relative;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.white};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: 1;
    font-size: clamp(22px, 3.8vw, 36px);

    /* Chromatic Aberration Ghost – dezenter gemacht */
    .ghost {
        position:absolute; inset:0;
        color: transparent;
        text-shadow: 1px 0 0 rgba(219,50,62,.6), -1px 0 0 rgba(49,208,170,.6);
        filter: blur(.3px);
        opacity: .0;
        transition: opacity .25s ease;
    }
    .solid { position:relative; }

    ${Card}:hover &,
    ${Card}:focus-visible & {
        text-shadow: 0 0 10px rgba(219,50,62,.35), 0 2px 8px rgba(0,0,0,.30);
        .ghost { opacity:.7; }
    }
`;

const Panel = styled.div`
    /* collapsed */
    max-height: 0;
    opacity: 0;
    transform-origin: top center;
    transform: translateY(-6px) rotateX(-6deg);
    overflow: hidden;
    will-change: transform, opacity, max-height;

    /* spring-open zusätzlich bei Hover, aber Scroll zeigt es dauerhaft */
    ${Card}:hover &,
    ${Card}:focus-within &,
    ${Card}:focus-visible & {
        animation: ${springOpen} .46s cubic-bezier(.22,.8,.2,1) both;
    }
`;

const PanelInner = styled.div`
    position: relative;
    margin-top: 10px;
    padding: 14px 16px 16px;
    border-radius: 12px;
    /* Lesbarkeit: dichteres, deckenderes Panel + Blur */
    background: ${({ theme }) => theme.utils.alpha("#000", .36)};
    backdrop-filter: blur(8px) saturate(120%);
    border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .10)};
    box-shadow:
            0 20px 50px rgba(0,0,0,.45),
            0 0 0 1px ${({ theme }) => theme.utils.alpha("#fff", .04)} inset;

    ${Card}:hover &,
    ${Card}:focus-visible & {
        box-shadow:
                0 24px 60px rgba(0,0,0,.50),
                0 0 0 1px ${({ theme }) => theme.utils.alpha("#fff", .06)} inset,
                0 0 0 1px ${({ theme }) => theme.colors.primary};
    }
`;

const Meta = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 12px;
    letter-spacing: .14em;
    text-transform: uppercase;
    margin-bottom: 6px;
`;

/* Wichtig: Word & Mini VOR Text definieren! */
const Word = styled.span` display: inline-block; `;
const Mini = styled.span` display: inline-block; `;

// ============ NEW: Title (char cascade) – via Scroll sichtbar ============
const Title = styled.h4`
    margin: 0 0 10px 0;
    color: ${({ theme }) => theme.colors.white};
    font-family: ${({ theme }) => theme.fonts.heading};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    font-size: clamp(18px, 2.6vw, 22px);
    line-height: 1.25;
    display: inline-block;
    position: relative;
    contain: content;
    text-shadow: 0 1px 1px rgba(0,0,0,.35);

    &[data-animated] span { display: inline-block; }

    /* Statt Hover: beim Scroll-Reveal der Row animieren */
    ${Row}[data-in] & [style] {
        animation: ${charIn} .55s cubic-bezier(.2,.8,.2,1) both;
        animation-delay: calc(var(--i) * 14ms);
    }
`;

const Char = styled.span``;

// Shine nur auf Hover, niedriger, damit Text nicht überstrahlt
const Shine = styled.i`
  position: absolute; inset: 0; pointer-events: none; display:block;
  --m: linear-gradient(110deg, transparent 0 46%, rgba(255,255,255,.25) 50%, transparent 54%);
  mask-image: var(--m);
  mask-size: 240% 100%;
  opacity:.0;
  ${Card}:hover & { opacity:.5; animation: ${shineSweep} 1.1s ease both; animation-delay: .1s; }
`;

// ============ NEW: Paragraph (word pop) – via Scroll sichtbar ============
const Text = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.6;
  display: inline;
  word-break: break-word;

  &[data-animated] { contain: content; }

  /* Beim Eintritt animieren – danach bleibt es stehen (lesbar) */
  ${Row}[data-in] & ${Word}{
    animation: ${wordPop} .5s cubic-bezier(.22,.8,.2,1) both;
    animation-delay: calc(var(--wi) * 28ms + 40ms);
  }
  ${Row}[data-in] & ${Mini}{
    animation: ${miniRise} .34s ease both;
    animation-delay: calc(var(--wi) * 28ms + var(--ci) * 6ms + 60ms);
  }
`;

export const PanelFxDemo = css``;
