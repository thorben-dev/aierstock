// src/components/FounderSection.jsx
import React from "react";
import styled, { keyframes, css } from "styled-components";
import { useInView } from "react-intersection-observer";

// Platzhalterbild – bitte später ersetzen:
import FounderImg from "../assets/team/8f16cddd-ca2f-47f8-9f56-b116474d9a2b.webp";

export default function FounderSection({
                                           image = FounderImg,
                                           eyebrow = "Über den Gründer",
                                           title = "Tim Aierstock",
                                       }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

    return (
        <Wrap ref={ref}>
            <Container>
                <Media $in={inView}>
                    <Img
                        src={image}
                        alt="Tim Aierstock – Gründer von Taurus Media"
                        sizes="(min-width: 1024px) 45vw, 100vw"
                    />
                </Media>

                <Text $in={inView}>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <Title>
                        Hey, mein Name ist <Accent>{title}</Accent>.
                    </Title>

                    <Intro>
                        Kreativer Kopf, Vollblut-Papa, stolzer Ehemann – und immer auf der
                        Jagd nach dem perfekten Moment.
                        <br />
                        Meine Leidenschaft? Mit meiner Kamera Geschichten erzählen und
                        einzigartige Augenblicke in etwas Besonderes verwandeln.
                    </Intro>

                    <Story>
                        <p>
                            Aufgewachsen auf der Schwäbischen Alb bei Ulm war Kreativität
                            schon immer Teil meines Lebens – zuerst am Schlagzeug, später
                            hinter der Kamera. 2018 entdeckte ich die Fotografie für mich und
                            ahnte noch nicht, dass sie mein Leben komplett verändern würde.
                        </p>

                        <p>
                            In einem alten Hühnerstall baute ich mein erstes Studio – eine
                            simple Ecke mit Dauerlicht, aber der Beginn von etwas Großem.
                            Hier lernte ich, Menschen mit meiner Kamera zu lesen und
                            Geschichten in Bildern zu erzählen.
                        </p>

                        <p>
                            2020 wagte ich den nächsten Schritt: Mein erstes richtiges
                            Fotostudio entstand in einem alten Firmengebäude. Zwischen
                            Kaffeeduft, Gesprächen und Lachen wuchs nicht nur mein Portfolio,
                            sondern auch die Vision, aus Momenten bleibende Erinnerungen zu
                            schaffen – so entstand Taurox Media.
                        </p>
                    </Story>
                </Text>
            </Container>
        </Wrap>
    );
}

/* ---------- Animations ---------- */
const rise = keyframes`
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const zoom = keyframes`
    from { opacity: 0; transform: scale(1.05); }
    to   { opacity: 1; transform: scale(1); }
`;

/* ---------- Styles ---------- */
const Wrap = styled.section`
    position: relative;
    padding: ${({ theme }) => theme.spacing(14)} 0;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
`;

const Container = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.container.gutter};
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: ${({ theme }) => theme.spacing(8)};
    align-items: center;

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        grid-template-columns: 1fr;
    }
`;

const Media = styled.figure`
    margin: 0;
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    transform-origin: center;
    opacity: 0;
    transform: scale(1.05);
    ${({ $in }) =>
            $in &&
            css`
                animation: ${zoom} 1s cubic-bezier(0.22, 0.61, 0.36, 1) both;
            `}
`;

/* Native Lazy-Loading + async Decoding + niedrige Priorität (unterhalb der Falz) */
const Img = styled.img.attrs({
    loading: "lazy",
    decoding: "async",
    fetchpriority: "low",
})`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    aspect-ratio: 4 / 5;
`;

const Text = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing(4)};
    opacity: 0;
    ${({ $in }) =>
            $in &&
            css`
                animation: ${rise} 0.8s ease both 0.3s;
            `}
`;

const Eyebrow = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: 0.14em;
    text-transform: uppercase;
`;

const Title = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.colors.white};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(28px, 4vw, 44px);
    line-height: ${({ theme }) => theme.lineHeights.h};
`;

const Accent = styled.span`
    color: ${({ theme }) => theme.colors.primary};
`;

const Intro = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    line-height: ${({ theme }) => theme.lineHeights.body};
`;

const Story = styled.div`
    display: grid;
    gap: ${({ theme }) => theme.spacing(3)};
    p {
        margin: 0;
        color: ${({ theme }) => theme.colors.text};
        line-height: ${({ theme }) => theme.lineHeights.body};
    }
`;
