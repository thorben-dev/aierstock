import React from "react";
import styled, { keyframes } from "styled-components";

import l1 from "../assets/clientsMarquee/1.svg";
import l2 from "../assets/clientsMarquee/2.svg";
import l3 from "../assets/clientsMarquee/3.svg";
import l4 from "../assets/clientsMarquee/4.svg";
import l5 from "../assets/clientsMarquee/5.svg";
import l6 from "../assets/clientsMarquee/6.svg";
import l7 from "../assets/clientsMarquee/7.svg";
import l8 from "../assets/clientsMarquee/8.svg";
import l9 from "../assets/clientsMarquee/9.svg";
import l10 from "../assets/clientsMarquee/10.svg";

export default function ClientsMarqueeSection({
                                                  tiltDeg = -5,
                                                  speed = 22,
                                                  height = 180,
                                                  gap = 32,
                                                  grayscale = true,
                                              }) {
    const logos = [
        { src: l1 }, { src: l2 }, { src: l3 }, { src: l4 }, { src: l5 },
        { src: l6 }, { src: l7 }, { src: l8 }, { src: l9 }, { src: l10 },
    ];

    const tripled = [...logos, ...logos, ...logos];

    return (
        <FullWidthSection>
            <Inner>
                <Header>
                    <Eyebrow>Wir für euch</Eyebrow>
                    <Title>UNSERE KUNDEN.</Title>
                </Header>

                <Viewport>
                    <RotatedBelt style={{ transform: `rotate(${tiltDeg}deg)` }}>
                        <Track $speed={speed} $gap={gap} aria-hidden="true">
                            {tripled.map((logo, i) => (
                                <Item
                                    key={i}
                                    style={{ transform: `rotate(${-tiltDeg}deg)` }}
                                    $gap={gap}
                                >
                                    <Logo
                                        src={logo.src}
                                        alt=""
                                        aria-hidden="true"
                                        draggable={false}
                                        $h={height}
                                        $gray={grayscale}
                                    />
                                </Item>
                            ))}
                        </Track>
                    </RotatedBelt>
                </Viewport>
            </Inner>
        </FullWidthSection>
    );
}

/* ---------- styled ---------- */

const FullWidthSection = styled.section`
    position: relative;
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    overflow: hidden;
`;

const Inner = styled.div`
    position: relative;
    width: 100%;
    padding: ${({ theme }) => theme.spacing(10)} 0 ${({ theme }) => theme.spacing(16)};
    display: flex;
    flex-direction: column;
    align-items: center;
    user-select: none;
`;

const Header = styled.div`
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing(6)};
    z-index: 2;
    position: relative;
    pointer-events: none;
`;

const Eyebrow = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.9;
`;

const Title = styled.h2`
    margin: ${({ theme }) => theme.spacing(1)} 0 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(28px, 4.2vw, 44px);
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: ${({ theme }) => theme.lineHeights.h};
`;

const loop = keyframes`
    0%   { transform: translateX(0); }
    100% { transform: translateX(-33.3333%); }
`;

const Viewport = styled.div`
    position: relative;
    height: 300px; 
    width: 100vw;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;

    mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        height: 180px;
    }
`;

const RotatedBelt = styled.div`
    position: absolute;
    inset: -50px; 
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: center;
    pointer-events: none;
`;

const Track = styled.div`
    display: inline-flex;
    width: max-content;
    will-change: transform;
    animation: ${loop} ${({ $speed }) => $speed}s linear infinite;
    pointer-events: none;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const Item = styled.div`
    display: grid;
    place-items: center;
    padding: 0 ${({ $gap }) => $gap}px;
    opacity: 0.9;
    filter: drop-shadow(0 4px 10px rgba(0,0,0,.25));
    pointer-events: none;

    &:nth-child(5n+2) {
        opacity: 1;
    }
`;

const Logo = styled.img`
    display: block;
    height: ${({ $h }) => $h}px;
    width: auto;
    object-fit: contain;
    filter: ${({ $gray }) => ($gray ? "grayscale(1) brightness(1.08)" : "none")};
    transition: transform 0.25s ease;
    pointer-events: none;

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        height: calc(${({ $h }) => $h}px * 0.8);
    }
`;
