import React from "react";
import styled from "styled-components";
import HeroImg from "../assets/samuele-errico-piccarini-FMbWFDiVRPs-unsplash 1.svg";

export default function Hero() {
    return (
        <HeroWrap>
            <BgImage
                src={HeroImg}
                alt=""
                aria-hidden="true"
                // sizes hilft dem Browser beim Ressourcen-Management
                sizes="100vw"
            />
            <Overlay />
            <Inner>
                <Title>Servus, Grüezi und Hallo.</Title>
                <Sub>
                    Vom Einzel-Shooting, über Social Media Management, bis hin zur Eventbegleitung, <br />
                    wir setzen eure Visionen professionell um. Vom ersten bis zum letzten Moment!
                </Sub>
            </Inner>
        </HeroWrap>
    );
}

// ---------- styled ----------
const HEADER_H = 92;

const HeroWrap = styled.section`
    position: relative;
    height: 100dvh;
    min-height: 540px;
    display: grid;
    place-items: center;
    text-align: center;
    padding: 0 ${({ theme }) => theme.container.gutter};
    overflow: hidden;

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        min-height: 460px;
        padding: 0 ${({ theme }) => theme.spacing(4)};
    }
`;

// Native Lazy-Loading + asynchrones Decoding + niedrigere Fetch-Priorität
const BgImage = styled.img.attrs({
    loading: "lazy",
    decoding: "async",
    fetchpriority: "low",
})`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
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
    padding-top: ${HEADER_H}px; /* damit Text nicht unter Header liegt */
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
