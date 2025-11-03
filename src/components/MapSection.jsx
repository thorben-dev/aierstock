import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import Map from "../assets/map/Karte.svg";

export default function MapSection({
                                       eyebrow = "Wo waren wir?",
                                       title = "WIR AUF ACHSE.",
                                       map = Map,
                                       pins = [
                                           { x: 57, y: 50, label: "Berlin" },
                                           { x: 53, y: 34, label: "Hannover" },
                                           { x: 66, y: 61, label: "Nürnberg" },
                                           { x: 45, y: 66, label: "Stuttgart" },
                                           { x: 38, y: 72, label: "Basel" },
                                           { x: 48, y: 72, label: "Hayingen" }, // neuer Pin
                                       ],
                                       tint = true,
                                       tintOpacity = 0.9,
                                   }) {
    const [hovered, setHovered] = useState(null);

    const focus = pins.find((p) => /hayingen/i.test(p.label));

    return (
        <Wrap>
            <Header>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Title>{title}</Title>
            </Header>

            <Card>
                <Canvas>
                    <Img src={map} alt="Karte" />
                    {tint && <Tint style={{ opacity: tintOpacity }} />}

                    {/* 100-km-Radius um Hayingen */}
                    {focus && (
                        <Radius
                            style={{
                                left: `${focus.x}%`,
                                top: `${focus.y}%`,
                                width: "18%",
                                height: "18%",
                            }}
                            aria-hidden="true"
                        />
                    )}

                    {pins.map((p, i) => (
                        <PinWrapper
                            key={`${p.x}-${p.y}-${i}`}
                            style={{ left: `${p.x}%`, top: `${p.y}%` }}
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                            aria-label={p.label}
                        >
                            <Pin>
                                <Halo />
                                <Pulse />
                                <Core />
                            </Pin>

                            {hovered === i && (
                                <Tooltip>
                                    <TooltipInner>{p.label}</TooltipInner>
                                </Tooltip>
                            )}
                        </PinWrapper>
                    ))}
                </Canvas>
            </Card>
        </Wrap>
    );
}

/* ---------- styled ---------- */

const Wrap = styled.section`
    padding: ${({ theme }) => theme.spacing(12)} 0;
    color: ${({ theme }) => theme.colors.text};
`;

const Header = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto ${({ theme }) => theme.spacing(4)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    text-align: center;
`;

const Eyebrow = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: 0.14em;
    text-transform: uppercase;
`;

const Title = styled.h2`
    margin: ${({ theme }) => theme.spacing(1)} 0 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(24px, 4.6vw, 40px);
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: ${({ theme }) => theme.lineHeights.h};
`;

const Card = styled.div`
    max-width: 910px;
    margin: 0 auto;
    border-radius: 25px;
    background: ${({ theme }) => theme.colors.surface};
    box-shadow: 0 18px 60px rgba(0, 0, 0, 0.35);
    position: relative;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.border};
    padding: ${({ theme }) => theme.spacing(4)};
`;

const Canvas = styled.div`
    position: relative;
    width: 100%;
    aspect-ratio: 910 / 820;
    border-radius: 18px;
    overflow: hidden;

    @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
        aspect-ratio: 1 / 1;
    }
`;

const Img = styled.img`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 16px 24px rgba(0, 0, 0, 0.35));
    z-index: 0;
`;

const Tint = styled.div`
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(180deg, #db323e 0%, #751b21 100%);
    mix-blend-mode: multiply;
    pointer-events: none;
`;

/* 100-km-Radius-Kreis */
const Radius = styled.div`
    position: absolute;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.colors.white};
    opacity: 0.55;
    z-index: 2;
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.25);
    pointer-events: none;
`;

/* ---- Pins ---- */

const pop = keyframes`
    from { transform: translate(-50%, -70%) scale(.6); opacity: 0; }
    to   { transform: translate(-50%, -70%) scale(1); opacity: 1; }
`;

const breathe = keyframes`
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: .55; }
    50%      { transform: translate(-50%, -50%) scale(1.18); opacity: .85; }
`;

const ripple = keyframes`
    0%   { transform: translate(-50%, -50%) scale(.5); opacity: .6; }
    70%  { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
    100% { opacity: 0; }
`;

const fadeUp = keyframes`
    from { opacity: 0; transform: translate(-50%, -120%) scale(.96); }
    to   { opacity: 1; transform: translate(-50%, -150%) scale(1); }
`;

const PinWrapper = styled.div`
    position: absolute;
    transform: translate(-50%, -70%);
    z-index: 3;
    will-change: transform, filter;
    transition: transform 0.25s ease, filter 0.25s ease;

    &:hover {
        transform: translate(-50%, -76%) scale(1.02);
    }
`;

const Pin = styled.div`
    position: relative;
    width: 28px;
    height: 28px;
    animation: ${pop} 0.35s ease both;
    cursor: pointer;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const Halo = styled.span`
    position: absolute;
    left: 50%;
    top: 50%;
    width: 34px;
    height: 34px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: radial-gradient(
            circle,
            ${({ theme }) => theme.colors.primary} 0%,
            rgba(219, 50, 62, 0.25) 40%,
            transparent 70%
    );
    filter: blur(6px);
    opacity: 0.65;
    pointer-events: none;
`;

const Pulse = styled.span`
    position: absolute;
    left: 50%;
    top: 50%;
    width: 28px;
    height: 28px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.colors.white};
    background: rgba(255, 255, 255, 0.06);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    animation: ${breathe} 1.6s ease-in-out infinite;

    &::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 50%;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid ${({ theme }) => theme.colors.primary};
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.5);
        animation: ${ripple} 1.8s ease-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        &::after {
            display: none;
        }
    }
`;

const Core = styled.span`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 30%,
    #fff,
    #f5f5f5 45%,
    #e6e6e6 100%
  );
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85) inset,
    0 6px 14px rgba(0, 0, 0, 0.35);

  &::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 4px;
    height: 4px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 6px ${({ theme }) => theme.colors.primary};
  }
`;

/* ---- Tooltip ---- */

const Tooltip = styled.div`
    position: absolute;
    left: 50%;
    top: -8px;
    transform: translate(-50%, -150%);
    animation: ${fadeUp} 0.22s ease forwards;
    pointer-events: none;
    z-index: 4;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const TooltipInner = styled.div`
    position: relative;
    padding: 8px 12px;
    border-radius: 12px;
    color: ${({ theme }) => theme.colors.white};
    font-size: 0.92rem;
    line-height: 1;
    backdrop-filter: blur(8px);
    background: linear-gradient(180deg, rgba(22, 22, 22, 0.9), rgba(18, 18, 18, 0.9));
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.35);

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1px;
        background: linear-gradient(120deg, #db323e, #751b21);
        -webkit-mask: linear-gradient(#000 0 0) content-box,
        linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
    }

    &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -8px;
        transform: translateX(-50%);
        border: 8px solid transparent;
        border-top-color: rgba(18, 18, 18, 0.9);
        filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.35));
    }
`;
