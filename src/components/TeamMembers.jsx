// src/components/TeamMembers.jsx
import React from "react";
import styled, { keyframes } from "styled-components";

// 🔸 Platzhalter-Bilder – gern später ersetzen
import ph1 from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807695 1.svg";
import ph2 from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807517 1.svg";
import ph3 from "../assets/services/workShowcase/female-mechanic-repairing-vehicle-brake-disc-2021-08-31-21-41-36-utc 1.svg";
import ph4 from "../assets/services/workShowcase/pexels-artem-podrez-8985910 1.svg";
import ph5 from "../assets/services/workShowcase/pexels-arnie-watkins-3156482 1.svg";

const DEFAULT_TEAM = [
    { id: "videograf", name: "Alex Müller", role: "Videograf", img: ph1, blurb: "Bewegtbild mit Tempo, Emotion und Story. Vom Dreh bis Color Grading – Alex sorgt für den cineastischen Look. Hier kann jetzt deutlich mehr Text stehen – ausführliche Beschreibungen, Beispiele, eingesetzte Tools, Workflow, etc. Dadurch testest du den Scroll im Overlay." },
    { id: "fotograf", name: "Lea Schneider", role: "Fotografin", img: ph2, blurb: "Portraits, Events, Reportage: Lea fängt echte Momente ein und hält eure Markenästhetik konsistent. Langer Text: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer porta massa at nibh aliquam, sed tempus erat pretium. Curabitur ut tellus vitae urna aliquam faucibus. Proin at erat et dui aliquet pretium." },
    { id: "editor", name: "Tom Wagner", role: "Cutter / Editor", img: ph3, blurb: "Schnitt, Sound-Design und Rhythmus. Tom macht aus Material Geschichten, die hängen bleiben." },
    { id: "social", name: "Mara Hofmann", role: "Social Media Managerin", img: ph4, blurb: "Redaktionspläne, Content-Pipelines, Reels in Echtzeit. Mara sorgt dafür, dass Content gesehen wird." },
    { id: "producer", name: "Jonas Berger", role: "Producer / Projektmanager", img: ph5, blurb: "Abläufe, Budgets, Timings. Jonas hält die Fäden zusammen – vom Kickoff bis zur Auslieferung." },
];

export default function TeamMembers({ items = DEFAULT_TEAM, eyebrow = "Das Team", title = "Unsere Crew" }) {
    return (
        <Wrap>
            <Header>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Title>{title}</Title>
            </Header>

            <List>
                {items.map((m, i) => (
                    <Tile
                        key={m.id}
                        role="img"
                        aria-label={`${m.name}, ${m.role}`}
                        tabIndex={0}
                        style={{ "--delay": `${i * 60}ms` }}
                    >
                        <img src={m.img} alt="" aria-hidden="true" />
                        <OverlayTitle>{m.name}</OverlayTitle>
                        <OverlaySubtitle>{m.role}</OverlaySubtitle>
                        <TextBlock>
                            <div className="inner">
                                <p>{m.blurb}</p>
                            </div>
                        </TextBlock>
                    </Tile>
                ))}
            </List>
        </Wrap>
    );
}

/* =================== Styles =================== */
const rise = keyframes`
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const Wrap = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(14)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    color: ${({ theme }) => theme.colors.text};
`;

const Header = styled.div`
    text-align: center;
    display: grid;
    gap: ${({ theme }) => theme.spacing(2)};
    margin-bottom: ${({ theme }) => theme.spacing(6)};
    & > * { opacity: 0; animation: ${rise} .45s ease both; }
    & > *:nth-child(1) { animation-delay: 60ms; }
    & > *:nth-child(2) { animation-delay: 140ms; }
`;

const Eyebrow = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: .14em;
    text-transform: uppercase;
`;

const Title = styled.h3`
    margin: 0;
    color: ${({ theme }) => theme.colors.white};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(24px, 4vw, 40px);
    letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
    line-height: ${({ theme }) => theme.lineHeights.h};
`;

/* ======= Untereinander, mittlere Breite, schön lesbar ======= */
const List = styled.div`
    max-width: 980px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr;   /* untereinander */
    gap: ${({ theme }) => theme.spacing(5)};

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        max-width: 100%;
        gap: ${({ theme }) => theme.spacing(4)};
    }
`;

/* ======= Bild-Kachel mit Platz für lange Texte ======= */
const Tile = styled.figure`
    position: relative;
    margin: 0;
    /* Höhe dynamisch: angenehm groß auf Desktop, kompakter auf Mobile */
    height: clamp(320px, 42vw, 560px);
    border-radius: 14px;
    overflow: hidden;
    isolation: isolate;
    cursor: pointer;
    animation: ${rise} .5s ease both var(--delay, 0ms);

    img {
        width: 100%; height: 100%; object-fit: cover; display: block;
        filter: grayscale(100%);
        transition: transform .45s ease, filter .45s ease;
    }

    &:hover img, &:focus img {
        transform: scale(1.04);
        filter: grayscale(0%);
    }

    /* Keyboard-Zugänglichkeit */
    &:focus { outline: none; box-shadow: 0 0 0 3px ${({ theme }) => theme.utils.alpha("#DB323E", .45)}; }
`;

const OverlayTitle = styled.h5`
    position: absolute; top: 7rem; left: 10%;
    margin: 0;
    font-size: clamp(20px, 3vw, 32px);
    background: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.black || "#000"};
    padding: 6px 16px;
    border-radius: 8px;
    transition: transform .2s ease-in-out;
    z-index: 2;

    ${Tile}:hover &,
    ${Tile}:focus & { transform: translateX(-80px); }
`;

const OverlaySubtitle = styled.span`
    position: absolute; top: 10rem; left: 8%;
    text-transform: uppercase; font-size: 12px; color: #fff;
    padding: 10px 15px; background: #000; border-radius: 8px;
    transition: transform .2s ease-in-out; z-index: 2;

    ${Tile}:hover &,
    ${Tile}:focus & { transform: translateX(-80px); }
`;

/* ======= Overlay mit Scroll, damit lange Texte lesbar bleiben ======= */
const TextBlock = styled.div`
    position: absolute;
    inset: 0;
    opacity: 0;
    transform: translateX(100%);
    transition: transform .4s ease-in-out, opacity .4s ease-in-out;
    background: linear-gradient(
            -75deg,
            rgba(0,0,0,1) 65%,
            rgba(50,50,50,1) 75%,
            rgba(0,0,0,0) 18%
    );
    color: #fff;
    display: grid;

    /* Inhalt separat, damit wir nur den Text scrollen – nicht das ganze Overlay */
    .inner {
        align-self: start;
        padding: 80px 40px 96px 280px;
        font-size: 18px;
        line-height: ${({ theme }) => theme.lineHeights.body};
        max-width: 56ch;
        overflow-y: auto;
        max-height: 100%;

        /* dezente Scrollbar */
        scrollbar-width: thin;
        scrollbar-color: rgba(255,255,255,.35) transparent;
    }

    .inner::-webkit-scrollbar { width: 8px; }
    .inner::-webkit-scrollbar-thumb { background: rgba(255,255,255,.35); border-radius: 8px; }
    .inner::-webkit-scrollbar-track { background: transparent; }

    ${Tile}:hover &,
    ${Tile}:focus & {
        opacity: 1;
        transform: translateX(0%);
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        .inner { padding: 60px 28px 72px 120px; font-size: 16px; }
    }

    @media (prefers-reduced-motion: reduce) {
        transition: opacity .2s ease;
        transform: none;
        ${Tile}:hover &, ${Tile}:focus & { transform: none; }
    }
`;
