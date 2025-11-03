// src/components/Offerings.jsx
import React, { useRef, useEffect, useState } from "react";
import styled from "styled-components";
import {
    Clapperboard,        // Videographie
    Camera,              // Fotografie
    Drone,               // Drohnenaufnahmen
    Share2,              // Social Media
    PanelsTopLeft,       // Werbetechnik
    MonitorSmartphone    // Websites
} from "lucide-react";

export default function Offerings({
                                      eyebrow = "Unser Portfolio",
                                      title = "Was wir anbieten",
                                      note = "Foto, Film, Drohne, Social Media, Werbetechnik und Web – alles aus einer Hand.",
                                      items = DEFAULT_ITEMS,
                                  }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
            { threshold: 0.15 }
        );
        if (ref.current) io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    return (
        <Wrap ref={ref} data-in={inView ? "" : undefined}>
            <Header>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Title>{title}</Title>
                {note && <Note>{note}</Note>}
            </Header>

            <Grid>
                {items.map((it) => (
                    <Card key={it.id} id={it.id}>
                        <IconWrap aria-hidden="true">{<it.icon size={28} />}</IconWrap>
                        <CardTitle>{it.title}</CardTitle>
                        <CardText dangerouslySetInnerHTML={{ __html: it.text }} />
                        {it.badge && <Badge>{it.badge}</Badge>}
                    </Card>
                ))}
            </Grid>
        </Wrap>
    );
}

/* ---------- Inhalt ---------- */
const DEFAULT_ITEMS = [
    {
        id: "videographie",
        title: "Videographie",
        text:
            "Cinematic Storytelling von Konzept bis Color Grading: Imagefilme, Event-Recaps, Recruiting & Produktvideos – im passenden Format für alle Plattformen.",
        icon: Clapperboard,
    },
    {
        id: "fotografie",
        title: "Fotografie",
        text:
            "Authentische, gestochen scharfe Bilder: Events, Portraits, Reportage & Produkt. Wir fangen echte Emotionen und eure Markenästhetik konsistent ein.",
        icon: Camera,
    },
    {
        id: "drohnenaufnahmen",
        title: "Drohnenaufnahmen",
        text:
            "Luftaufnahmen mit Wow-Faktor – 4K Videos & Fotos, dynamische Reveals, Establishing Shots. Selbstverständlich <b>inkl. Genehmigungen & Sicherheit</b>.",
        icon: Drone,
    },
    {
        id: "social-media",
        title: "Social Media",
        text:
            "Redaktionspläne, Content-Pipelines & Performance-Creatives. Reels & Shorts in Echtzeit vor Ort, Community-Management und Reporting inklusive.",
        icon: Share2,
    },
    {
        id: "werbetechnik",
        title: "Werbetechnik",
        text:
            "Vom Entwurf bis zur Umsetzung: Fahrzeugbeschriftung, Schilder, Banner, Messe-Branding. Einheitlicher Look über alle Kontaktpunkte.",
        icon: PanelsTopLeft,
    },
    {
        id: "websites",
        title: "Maßgeschneiderte Websites",
        text:
            "Konzeption, Design & Umsetzung performanter Webauftritte – <b>in Kooperation mit Domovia</b>. Fokus auf Speed, SEO & Conversion.",
        icon: MonitorSmartphone,
        badge: "mit Domovia",
    },
];

/* ---------- Styles ---------- */
const Wrap = styled.section`
  max-width: ${({ theme }) => theme.container.max};
  margin: ${({ theme }) => theme.spacing(12)} auto ${({ theme }) => theme.spacing(14)};
  padding: 0 ${({ theme }) => theme.container.gutter};
  color: ${({ theme }) => theme.colors.text};

  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition: opacity .6s ease, transform .6s ease;
  &[data-in] { opacity: 1; transform: translate3d(0,0,0); }

  @media (prefers-reduced-motion: reduce) {
    transition: none; transform: none; opacity: 1;
  }
`;

const Header = styled.div`
  text-align: center;
  display: grid;
  gap: ${({ theme }) => theme.spacing(2)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`;

const Eyebrow = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Title = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.heading};
  letter-spacing: ${({ theme }) => theme.letterSpacings.wide};
  line-height: ${({ theme }) => theme.lineHeights.h};
  font-size: clamp(24px, 4vw, 40px);
`;

const Note = styled.p`
  margin: 0 auto;
  max-width: 640px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(4)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  position: relative;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: ${({ theme }) => theme.spacing(5)};
  box-shadow: 0 16px 40px rgba(0,0,0,.3);
  display: grid;
  gap: ${({ theme }) => theme.spacing(2.5)};
  transition: transform .2s ease, box-shadow .25s ease, border-color .2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 22px 60px rgba(0,0,0,.38);
    border-color: ${({ theme }) => theme.utils.alpha("#DB323E", .45)};
  }
`;

const IconWrap = styled.div`
  height: 46px; width: 46px;
  display: grid; place-items: center;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.white};
  background: linear-gradient(180deg, #DB323E 0%, #751B21 100%);
  box-shadow: 0 10px 22px rgba(219,50,62,.35);
`;

const CardTitle = styled.h4`
  margin: 0;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const CardText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: ${({ theme }) => theme.lineHeights.body};
`;

const Badge = styled.span`
  justify-self: start;
  margin-top: 2px;
  font-size: 12px;
  letter-spacing: .06em;
  color: ${({ theme }) => theme.colors.white};
  background: ${({ theme }) => theme.utils.alpha("#DB323E", .85)};
  border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .16)};
  border-radius: 999px;
  padding: 6px 10px;
`;
