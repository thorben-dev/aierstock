import React from "react";
import styled from "styled-components";
import grenzenlos from "../assets/blog/grenzenlos.svg";
import vatertag from "../assets/blog/vatertag.svg";
import mechanic from "../assets/blog/mechanic.svg";

export default function BlogSection({
                                        eyebrow = "Blog",
                                        title = "WAS GEHT BEI UNS.",
                                        note = "Folge uns auf Instagram und Facebook – um nichts mehr zu verpassen.",
                                        posts = [
                                            {
                                                title: "Aftermovie: Rock Dein Leben 2025",
                                                date: "2025-08-31",
                                                image: grenzenlos,
                                                href: "#",
                                            },
                                            {
                                                title: "Vatertagsfest",
                                                date: "2025-09-21",
                                                image: vatertag,
                                                href: "#",
                                            },
                                            {
                                                title: "Von Null auf 100% GalaBau Everhartz",
                                                date: "2025-09-01",
                                                image: mechanic,
                                                href: "#",
                                                grayscale: true,
                                            },
                                        ],
                                    }) {
    return (
        <Wrap>
            <HeaderRow>
                <div>
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <Title>{title}</Title>
                </div>
                <Note>{note}</Note>
            </HeaderRow>

            <Grid>
                {posts.map((p, i) => {
                    const content = (
                        <Card $grayscale={p.grayscale}>
                            <Img
                                src={p.image}
                                alt={p.title}
                                // sizes unterstützt das richtige Source-Picking je Breakpoint
                                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            />
                            <Shade />
                            <Meta>
                                <DateBadge>{formatDate(p.date)}</DateBadge>
                                <CardTitle>{p.title}</CardTitle>
                            </Meta>
                        </Card>
                    );

                    return p.href ? (
                        <CardLink key={i} href={p.href} target="_blank" rel="noreferrer">
                            {content}
                        </CardLink>
                    ) : (
                        <div key={i}>{content}</div>
                    );
                })}
            </Grid>
        </Wrap>
    );
}

/* ---------- helpers ---------- */
function formatDate(d) {
    const dt = d instanceof Date ? d : new Date(d);
    const dd = String(dt.getDate()).padStart(2, "0");
    const mm = String(dt.getMonth() + 1).padStart(2, "0");
    const yyyy = dt.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
}

/* ---------- styled ---------- */
const Wrap = styled.section`
    padding: ${({ theme }) => theme.spacing(12)} 0;
    color: ${({ theme }) => theme.colors.text};
`;

const HeaderRow = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto ${({ theme }) => theme.spacing(6)};
    padding: 0 ${({ theme }) => theme.container.gutter};
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: ${({ theme }) => theme.spacing(6)};

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        grid-template-columns: 1fr;
        align-items: start;
    }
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

const Note = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
    text-align: right;
    max-width: 420px;
    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        text-align: left;
    }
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
`;

const CardLink = styled.a`
    text-decoration: none;
`;

const Card = styled.article`
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
    isolation: isolate;
    height: 420px;
    display: grid;
    transform: translateY(0);
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
        transform: translateY(-6px);
        box-shadow: 0 22px 60px rgba(0, 0, 0, 0.4);
    }

    ${({ $grayscale }) =>
            $grayscale &&
            `
    filter: grayscale(100%);
    &:hover { filter: grayscale(0%); }
  `}
`;

/* Native Lazy-Loading + async Decoding + geringere Fetch-Priorität */
const Img = styled.img.attrs({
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

const Shade = styled.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.55) 100%);
    z-index: 1;
`;

const Meta = styled.div`
    position: relative;
    z-index: 2;
    display: grid;
    gap: ${({ theme }) => theme.spacing(2)};
    align-content: start;
    padding: ${({ theme }) => theme.spacing(4)};
`;

const DateBadge = styled.span`
    display: inline-block;
    font-size: ${({ theme }) => theme.fontSizes.sm};
    color: ${({ theme }) => theme.colors.textMuted};
`;

const CardTitle = styled.h3`
    margin: 0;
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(18px, 2.6vw, 22px);
    line-height: 1.3;
    max-width: 22ch;
`;
