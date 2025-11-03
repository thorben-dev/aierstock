import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import team1 from "../assets/team/teamHero.svg";
import team2 from "../assets/team/teamHero2.svg";
import team3 from "../assets/team/teamHero3.svg";

const IMAGES = [team1, team2, team3];

export default function TeamHero() {
    const [index, setIndex] = useState(0);

    // automatischer Bildwechsel alle 6 Sekunden
    useEffect(() => {
        const id = setInterval(() => {
            setIndex(i => (i + 1) % IMAGES.length);
        }, 6000);
        return () => clearInterval(id);
    }, []);

    return (
        <HeroWrap>
            {IMAGES.map((src, i) => (
                <BgImage
                    key={i}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    $active={i === index}
                />
            ))}
            <Overlay />
            <Inner>
                <Title>Unser Team</Title>
                <Sub>
                    Leidenschaftlich. Kreativ. Echt.<br />
                    Lerne die Menschen hinter Taurox Media kennen.
                </Sub>
            </Inner>
        </HeroWrap>
    );
}

// ---------- styled ----------
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const HEADER_H = 92;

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

const BgImage = styled.img`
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
    padding-top: ${HEADER_H}px;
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
