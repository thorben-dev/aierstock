import React from "react";
import styled, { keyframes } from "styled-components";

/* Re-Use der gleichen Logos – falls du eigene Partner-Logos hast,
   einfach hier austauschen oder per Prop übergeben. */
import l1 from "../assets/services/partner/logo 1 1.svg";
import l2 from "../assets/services/partner/logo 2 1.svg";
import l3 from "../assets/services/partner/logo 3 1.svg";
import l4 from "../assets/services/partner/jaguar2 1.svg";
import l5 from "../assets/services/partner/logo 4 1.svg";
import l6 from "../assets/services/partner/suzuki 1.svg";

export default function PartnersMarquee({
                                            title = "Unsere Partner",
                                            eyebrow = "In Zusammenarbeit",
                                            tiltDeg = -4,
                                            speed = 24,
                                            height = 100,
                                            gap = 36,
                                            grayscale = true,
                                            logos: customLogos,
                                        }) {
    const logos = customLogos ?? [
        { src: l1 }, { src: l2 }, { src: l3 }, { src: l4 }, { src: l5 },
        { src: l6 },
    ];

    const tripled = [...logos, ...logos, ...logos];

    return (
        <FullWidthSection>
            <Inner>
                <Header>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <Title>{title}</Title>
                </Header>

                <FramedArea>
                    <Viewport>
                        <RotatedBelt style={{ transform: `rotate(${tiltDeg}deg)` }}>
                            <Track $speed={speed} aria-hidden="true">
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
                </FramedArea>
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
`;

const Inner = styled.div`
  position: relative;
  width: 100%;
  padding: ${({ theme }) => theme.spacing(10)} 0 ${({ theme }) => theme.spacing(12)};
  display: flex;
  flex-direction: column;
  align-items: center;
  user-select: none;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(5)};
  z-index: 2;
  position: relative;
`;
const Eyebrow = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: 0.95;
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

const FramedArea = styled.div`
  width: min(1100px, 92vw);
  border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .12)};
  border-radius: 14px;
  padding: ${({ theme }) => theme.spacing(4)} 0;
  background: linear-gradient(180deg, rgba(255,255,255,.02), rgba(255,255,255,.03));
  box-shadow: 0 10px 28px rgba(0,0,0,.28) inset;
`;

const Viewport = styled.div`
  position: relative;
  height: 220px;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    height: 160px;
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

  &:nth-child(5n+2) { opacity: 1; }
`;

const Logo = styled.img`
  display: block;
  height: ${({ $h }) => $h}px;
  width: auto;
  object-fit: contain;
  filter: ${({ $gray }) => ($gray ? "grayscale(1) brightness(1.08)" : "none")};
  transition: transform 0.25s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    height: calc(${({ $h }) => $h}px * 0.85);
  }
`;
