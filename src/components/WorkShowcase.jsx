import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

/**
 * Bilder:
 * Lege gern deine eigenen unter /src/assets/work/ ab und passe die Imports an.
 * Solange nix da ist, kannst du dieselben SVG/JPGs verwenden oder URLs übergeben.
 */
import img1 from "../assets/services/workShowcase/female-mechanic-repairing-vehicle-brake-disc-2021-08-31-21-41-36-utc 1.svg";
import img2 from "../assets/services/workShowcase/mechanic-hands-are-changing-oil-in-the-car-vehicl-2021-09-03-13-02-01-utc 1.svg";
import img3 from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807517 1.svg";
import img4 from "../assets/services/workShowcase/pexels-andrea-piacquadio-3807695 1.svg";
import img5 from "../assets/services/workShowcase/pexels-artem-podrez-8985910 1.svg";
import img6 from "../assets/services/workShowcase/pexels-arnie-watkins-3156482 1.svg";
import img7 from "../assets/services/workShowcase/walking-with-tyre-man-in-uniform-is-working-in-th-2022-02-03-19-05-34-utc 1.svg";


const DEFAULT_IMAGES = [img1, img2, img3, img4, img5, img6, img7].filter(Boolean);

export default function WorkShowcase({
                                         eyebrow = "Einblicke in unsere Arbeit",
                                         title = "Echte Momente –\nauf deiner Hochzeit",
                                         images = DEFAULT_IMAGES,
                                     }) {
    const wrapRef = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
            { threshold: 0.15 }
        );
        if (wrapRef.current) io.observe(wrapRef.current);
        return () => io.disconnect();
    }, []);

    return (
        <Section ref={wrapRef} data-in={inView ? "" : undefined}>
            <Header>
                <Eyebrow>{eyebrow}</Eyebrow>
                {/* Zeilenumbruch aus \n in <br/> */}
                <Title dangerouslySetInnerHTML={{ __html: title.replace(/\n/g, "<br/>") }} />
            </Header>

            <Grid>
                {images.map((src, i) => (
                    <Card key={i} data-ix>
                        <Img src={src} alt="" loading="lazy" />
                    </Card>
                ))}
            </Grid>
        </Section>
    );
}

/* ---------- styled ---------- */

const Section = styled.section`
  max-width: ${({ theme }) => theme.container.max};
  margin: ${({ theme }) => theme.spacing(10)} auto ${({ theme }) => theme.spacing(12)};
  padding: 0 ${({ theme }) => theme.container.gutter};

  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition: opacity .6s ease, transform .6s ease;
  &[data-in] { opacity: 1; transform: translate3d(0,0,0); }

  @media (prefers-reduced-motion: reduce) {
    transition: none; transform: none; opacity: 1;
  }
`;

const Header = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`;

const Eyebrow = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-size: clamp(12px, 1.6vw, 14px);
  letter-spacing: .28em;
  text-transform: uppercase;
  margin-bottom: 8px;
`;

const Title = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-weight: 800;
  line-height: 1.05;
  font-size: clamp(28px, 5.2vw, 52px);
`;

/**
 * Grid:
 *  - Desktop: 4 Spalten
 *  - Einige Kacheln spannen 2x2 für den „Hero“-Look (wie im Screenshot)
 *  - Tablet/Mobile reduzieren die Spalten, Spans werden automatisch zurückgenommen
 */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 160px;
  gap: ${({ theme }) => theme.spacing(2)};

  /* Layout-Muster: jede n-te Kachel größer */
  & > *:nth-child(1)  { grid-column: span 2; grid-row: span 2; }
  & > *:nth-child(2)  { grid-column: span 2; grid-row: span 2; }
  & > *:nth-child(4)  { grid-row: span 1; }
  & > *:nth-child(5)  { grid-row: span 1; }
  & > *:nth-child(7)  { grid-column: span 2; grid-row: span 2; }
  & > *:nth-child(9)  { grid-column: span 2; grid-row: span 1; }

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: 150px;

    & > * { grid-column: span 1; grid-row: span 1; }
    & > *:nth-child(1),
    & > *:nth-child(2),
    & > *:nth-child(7) { grid-column: span 2; grid-row: span 2; }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 140px;
    & > * { grid-column: span 1; grid-row: span 1; }
    & > *:nth-child(1) { grid-column: span 2; grid-row: span 2; }
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    grid-auto-rows: 180px;
    & > * { grid-column: span 1 !important; grid-row: span 1 !important; }
  }
`;

const Card = styled.figure`
  position: relative;
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  background: #141414;
  border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .08)};
  box-shadow: 0 12px 30px rgba(0,0,0,.35);

  /* Micro-Interaction */
  transform: translateZ(0);
  transition: transform .18s ease, box-shadow .25s ease, filter .2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 40px rgba(0,0,0,.42);
  }
`;

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1);
  transition: filter .25s ease, transform .25s ease;
  display: block;

  ${Card}:hover & {
    filter: grayscale(85%) contrast(1.05);
    transform: scale(1.02);
  }
`;
