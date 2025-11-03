// src/components/Statistics.js
import React from "react";
import styled from "styled-components";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function StatsSection() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

    const stats = [
        { value: 750, suffix: "+", label: "Einzelprojekte" },
        { value: 4.9, label: "Bewertung" },
        { value: 70, suffix: "+", label: "Großprojekte" },
        { value: 100, suffix: "%", label: "Zuverlässig!" },
    ];

    return (
        <Wrap ref={ref}>
            <Inner>
                {stats.map((s, i) => (
                    <StatItem key={i}>
                        <Number>
                            {inView && (
                                <CountUp
                                    end={s.value}
                                    duration={2}
                                    decimals={s.value % 1 !== 0 ? 1 : 0}
                                />
                            )}
                            {s.suffix && <span>{s.suffix}</span>}
                        </Number>
                        <Label>{s.label}</Label>
                    </StatItem>
                ))}
            </Inner>
        </Wrap>
    );
}

/* ---------- styled ---------- */

const Wrap = styled.section`
    position: relative;
    width: 100vw; /* komplette Breite */
    margin-left: calc(-50vw + 50%);
    background: ${({ theme }) => theme.gradients.primaryFooter};
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
    padding: ${({ theme }) => theme.spacing(10)} 0;
    color: ${({ theme }) => theme.colors.white};
    overflow: hidden;
`;

const Inner = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    text-align: center;
    align-items: center;
    gap: ${({ theme }) => theme.spacing(4)};

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        grid-template-columns: 2fr 2fr;
        row-gap: ${({ theme }) => theme.spacing(6)};
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
        grid-template-columns: 1fr;
    }
`;

const StatItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`;

const Number = styled.div`
    font-size: clamp(32px, 4vw, 56px);
    font-weight: 700;
    color: ${({ theme }) => theme.colors.white};
    line-height: 1.1;
    span {
        font-weight: 400;
        font-size: 0.9em;
        margin-left: 2px;
    }
`;

const Label = styled.div`
    margin-top: ${({ theme }) => theme.spacing(2)};
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.fontSizes.md};
    opacity: 0.9;
`;
