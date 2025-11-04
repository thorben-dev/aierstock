import React from "react";
import styled, { keyframes, css } from "styled-components";
import { useInView } from "react-intersection-observer";
import Car from "../assets/aboutUs/pexels-mo-eid-2631489 1.svg";

export default function AboutSection({
                                         eyebrow = "Über uns",
                                         titleLines = ["DEINE VERANSTALTUNG", "UNSER AUFTRAG."],
                                         copy = [
                                             "Wir erzählen Geschichten, die bleiben. Mit unseren Filmen fangen wir nicht nur Bilder ein – wir halten Emotionen, Atmosphäre und echte Momente fest. Jede Veranstaltung hat ihre eigene Magie, und genau die bringen wir auf den Bildschirm.",
                                             "Ob Festival, Firmenfeier oder Imageproduktion – wir liefern nicht einfach Videos, sondern Erlebnisse. Unser Ziel: Dein Projekt so in Szene zu setzen, dass man es nicht nur sieht, sondern spürt.",
                                         ],
                                         image = Car,
                                     }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

    return (
        <Wrap ref={ref}>
            <Container>
                <HeaderArea $in={inView}>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <Title>
                        {titleLines.map((l, i) => (
                            <span key={i}>{l}</span>
                        ))}
                    </Title>
                </HeaderArea>

                <ContentGrid>
                    <TextPanel $in={inView}>
                        {copy.map((p, i) => (
                            <p key={i} style={{ "--d": `${i * 70}ms` }}>
                                {p}
                            </p>
                        ))}
                    </TextPanel>

                    <MediaPanel>
                        <ImgWrap>
                            <MediaImg
                                src={image}
                                alt=""
                                aria-hidden="true"
                                $in={inView}
                                sizes="(min-width: 1024px) 50vw, 100vw"
                            />
                        </ImgWrap>
                    </MediaPanel>
                </ContentGrid>
            </Container>
        </Wrap>
    );
}

/* ---------- Animations ---------- */
const rise = keyframes`
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
    from { opacity: 0; transform: scale(.985); }
    to   { opacity: 1; transform: scale(1); }
`;
const parallaxZoom = keyframes`
    from { transform: scale(1.045) translateY(8px); }
    to   { transform: scale(1) translateY(0); }
`;

/* ---------- styled ---------- */
const Wrap = styled.section`
    padding: ${({ theme }) => theme.spacing(12)} 0;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
`;

const Container = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.container.gutter};
`;

const HeaderArea = styled.div`
    display: grid;
    justify-items: end;
    gap: ${({ theme }) => theme.spacing(2)};
    margin-bottom: ${({ theme }) => theme.spacing(6)};

    ${({ $in }) =>
            $in &&
            css`
                & > * {
                    animation: ${rise} 0.45s ease both;
                }
                & > *:nth-child(1) {
                    animation-delay: 60ms;
                }
                & > *:nth-child(2) {
                    animation-delay: 140ms;
                }
            `}
`;

const Eyebrow = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: 0.12em;
    text-transform: uppercase;
`;

const Title = styled.h2`
    margin: 0;
    text-align: right;
    display: grid;
    gap: ${({ theme }) => theme.spacing(1)};
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.white};
    line-height: ${({ theme }) => theme.lineHeights.h};
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    font-size: clamp(24px, 4vw, 40px);

    span {
        display: block;
    }
`;

const ContentGrid = styled.div`
    position: relative;
    display: grid;
    grid-template-columns: 1.08fr 1fr; /* etwas mehr Platz links wie im Shot */
    gap: 0;
    align-items: stretch;

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        grid-template-columns: 1fr;
        gap: ${({ theme }) => theme.spacing(4)};
    }
`;

/* Cut im Textpanel + Safe-Padding rechts, damit nie Text in die Schräge läuft */
const TextPanel = styled.div`
    position: relative;
    z-index: 2;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 18px;
    padding: ${({ theme }) => theme.spacing(8)};
    /* zusätzlicher Sicherheitsabstand zur Schräge */
    padding-right: clamp(36px, 7.5vw, 160px);
    color: ${({ theme }) => theme.colors.textMuted};
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);

    /* sauberer Cut von rechts-oben nach links-unten */
    --cut: 22%;
    clip-path: polygon(
            0% 0%,
            calc(100% - var(--cut)) 0%,
            100% 100%,
            0% 100%
    );

    /* leichte Schattierung entlang der Schräge für Tiefe */
    &::after {
        content: "";
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 90px;
        pointer-events: none;
        background: linear-gradient(270deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0) 70%);
        clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
    }

    p {
        margin: 0 0 ${({ theme }) => theme.spacing(6)};
        line-height: ${({ theme }) => theme.lineHeights.body};
        opacity: 0;
        transform: translateY(10px);

        ${({ $in }) =>
                $in &&
                css`
                    animation: ${rise} 0.45s ease both;
                    animation-delay: var(--d, 0ms);
                `}
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        clip-path: none;
        border-radius: 16px;
        padding-right: ${({ theme }) => theme.spacing(8)};
    }
`;

/* Bildkarte ohne Cut – sitzt „hinter“ dem Text und wird links überlappt */
const MediaPanel = styled.figure`
    position: relative;
    z-index: 1;
    margin: 0;
    margin-left: -150px; /* kräftiger Overlap wie im Screenshot */
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 18px;
    overflow: hidden;
    background: #000;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);

    @media (max-width: ${({ theme }) => theme.breakpoints.xl}) {
        margin-left: -80px;
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        margin-left: 0;
    }
`;

const ImgWrap = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    max-height: 520px;
    min-height: 420px;
    overflow: hidden;

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        max-height: 380px;
        min-height: 300px;
    }
`;

/* Native Lazy-Loading + async Decoding + niedrigere Fetch-Priorität */
const MediaImg = styled.img.attrs({
    loading: "lazy",
    decoding: "async",
    fetchpriority: "low",
})`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;

  opacity: 0;
  transform: scale(1.045) translateY(8px);

  ${({ $in }) =>
    $in &&
    css`
      animation: ${fadeIn} 0.35s ease both,
        ${parallaxZoom} 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both;
    `}
`;
