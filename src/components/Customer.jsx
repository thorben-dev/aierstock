import React from "react";
import styled, { keyframes, css } from "styled-components";
import { useInView } from "react-intersection-observer";
import Asian from "../assets/customer/asianwoman.svg";
import StylishGuy from "../assets/customer/stylishguy.svg";
import Hannah from "../assets/customer/hannah.svg";


export default function TestimonialsSection({
                                                eyebrow = "Erfahrungsberichte",
                                                title = "WAS SAGEN UNSERE KUNDEN.",
                                                items = [
                                                    {
                                                        name: "Caro – Albkracher Band",
                                                        text:
                                                            "Tim hat sensationelle Bilder und Videos von unserer Band gemacht, als wir in Eningen die Dirndl Meets Malle Party im Festzelt beschallt haben. Man hat ihn gar nicht bemerkt und trotzdem hat er die tollsten Momente eingefangen! Hat sehr viel Spaß gemacht mit dir, Tim! Lieben Dank und ich hoffe man sieht sich wieder! Alles Liebe!",
                                                        rating: 5,
                                                        avatar: Asian,
                                                    },
                                                    {
                                                        name: "Jo – Grenzenlos Band",
                                                        text:
                                                            "Ein wirklich sehr sympathischer Mensch der alleine oder auch in einem tollen Team super Arbeit abliefert egal ob Bilder oder Video. Wir als Band haben sein Arbeiten live erleben dürfen und können ihn nur Empfehlen!",
                                                        rating: 5,
                                                        avatar: StylishGuy,
                                                    },
                                                    {
                                                        name: "Hannah – Familienshooting",
                                                        text:
                                                            "Mega talentierter Fotograf, super freundlich und schnell in der Bildbearbeitung. Tolle Ergebnisse und kein unnötig langes Shooting. Geht voll auf die Wünsche der Kunden ein. Auch top organisiert und super im Umgang mit Kindern vor der Kamera. Jederzeit wieder!",
                                                        rating: 5,
                                                        avatar: Hannah,
                                                    },
                                                ],
                                            }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

    return (
        <Wrap ref={ref}>
            <Header $in={inView}>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Title>{title}</Title>
            </Header>

            <Grid $in={inView}>
                {items.map((it, i) => (
                    <Card key={i} style={{ "--stagger": `${i * 90}ms` }}>
                        <Top>
                            <Avatar>
                                {it.avatar ? (
                                    <img src={it.avatar} alt={it.name} />
                                ) : (
                                    <Initials>{getInitials(it.name)}</Initials>
                                )}
                            </Avatar>

                            <Name>{it.name}</Name>
                            {it.subtitle && <Subtitle>{it.subtitle}</Subtitle>}

                            <Stars aria-label={`Bewertung ${it.rating ?? 5} von 5`}>
                                {renderStars(it.rating ?? 5)}
                            </Stars>
                        </Top>

                        {/* Weißer Container für den Text */}
                        <TextBox>
                            <Text>{it.text}</Text>
                        </TextBox>
                    </Card>
                ))}
            </Grid>
        </Wrap>
    );
}

function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0]?.toUpperCase())
        .join("");
}

function renderStars(value) {
    const full = Math.floor(value);
    const half = value - full >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    const stars = [];

    for (let i = 0; i < full; i++) stars.push(<Star key={`f${i}`} variant="full" />);
    if (half) stars.push(<Star key="half" variant="half" />);
    for (let i = 0; i < empty; i++) stars.push(<Star key={`e${i}`} variant="empty" />);

    return stars;
}

/* ---------- animations ---------- */

const rise = keyframes`
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
`;

const popTilt = keyframes`
    0%   { opacity: 0; transform: perspective(800px) translateY(22px) rotateX(6deg) scale(.98); }
    60%  { opacity: 1; transform: perspective(800px) translateY(-2px) rotateX(0deg) scale(1.005); }
    100% { opacity: 1; transform: perspective(800px) translateY(0) rotateX(0deg) scale(1); }
`;

/* ---------- styled ---------- */

const Wrap = styled.section`
    padding: ${({ theme }) => theme.spacing(12)} 0;
    color: ${({ theme }) => theme.colors.text};
`;

const Header = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto ${({ theme }) => theme.spacing(6)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    text-align: center;

    ${({ $in }) =>
            $in &&
            css`
      & > * {
        animation: ${rise} 0.4s ease both;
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

const Grid = styled.div`
  max-width: ${({ theme }) => theme.container.max};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.container.gutter};
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(5)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }

  & > article {
    opacity: 0;
    transform: translateY(22px);
    ${({ $in }) =>
    $in &&
    css`
        animation: ${popTilt} 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) var(--stagger, 0ms)
          both;
      `}
  }
`;

const Card = styled.article`
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 16px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
    padding: ${({ theme }) => theme.spacing(6)};
    display: grid;
    grid-template-rows: auto 1fr;
    gap: ${({ theme }) => theme.spacing(4)};
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 22px 60px rgba(0, 0, 0, 0.35);
    }
`;

const Top = styled.header`
    display: grid;
    justify-items: center;
    gap: ${({ theme }) => theme.spacing(2)};
`;

const Avatar = styled.div`
    width: 64px;
    height: 64px;
    border-radius: 14px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.25);
    display: grid;
    place-items: center;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
`;

const Initials = styled.span`
    color: ${({ theme }) => theme.colors.white};
    font-weight: 700;
    font-size: ${({ theme }) => theme.fontSizes.lg};
    opacity: 0.85;
`;

const Name = styled.h3`
    margin: 0;
    color: ${({ theme }) => theme.colors.white};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: 700;
    text-align: center;
`;

const Subtitle = styled.div`
    margin-top: -6px;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    text-align: center;
`;

const Stars = styled.div`
    display: flex;
    gap: 6px;
`;

const Star = styled.span.attrs(({ variant }) => ({
    role: "img",
    "aria-label": variant === "empty" ? "Stern leer" : "Stern",
}))`
  width: 18px;
  height: 18px;
  display: inline-block;
  mask: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.88L18.18 22 12 18.6 5.82 22 7 14.15 2 9.27l6.91-1.01L12 2z"/></svg>')
    center / contain no-repeat;
  background: ${({ theme, variant }) =>
    variant === "empty"
        ? theme.colors.border
        : `linear-gradient(180deg, ${theme.colors.primary}, ${theme.utils.alpha(
            theme.colors.primary,
            0.75
        )})`};

  ${({ variant, theme }) =>
    variant === "half" &&
    `
      background: linear-gradient(90deg,
        ${theme.colors.primary} 0%,
        ${theme.colors.primary} 50%,
        ${theme.colors.border} 50%,
        ${theme.colors.border} 100%);
    `}
`;

const TextBox = styled.div`
  background: #ffffff;
  color: #1e1e1e;
  border-radius: 12px;
  padding: ${({ theme }) => theme.spacing(4)};
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
  border: 1px solid ${props => props.theme.utils.alpha("#000", 0.06)};
`;

const Text = styled.p`
  margin: 0;
  line-height: ${({ theme }) => theme.lineHeights.body};
  text-align: center;
`;
