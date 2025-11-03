import React from "react";
import styled from "styled-components";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/footer/tauroxmediagroup.svg";

export default function Footer() {
    return (
        <Wrap>
            {/* ---------- Logo Divider ---------- */}
            <LogoDivider>
                <Line />
                <Logo src={logo} alt="TaurusMedia Logo" />
                <Line />
            </LogoDivider>

            {/* ---------- Main Content ---------- */}
            <Top>
                <Column>
                    <Title>Besuche uns</Title>
                    <Info><Icon><MapPin size={16} /></Icon>72534 Hayingen, Bäckergasse 1</Info>
                    <Info><Icon><Phone size={16} /></Icon>01522 - 8294633</Info>
                    <Info><Icon><Mail size={16} /></Icon>info@taurusmedia.de</Info>
                    <Info>
                        <Icon />
                        <a href="https://www.taurusmedia.de" target="_blank" rel="noreferrer">
                            www.taurusmedia.de
                        </a>
                    </Info>
                </Column>

                <Column>
                    <Title>Öffnungszeiten</Title>
                    <List>
                        <li>Montag: 09:00 - 19:00 Uhr</li>
                        <li>Dienstag: 09:00 - 19:00 Uhr</li>
                        <li>Mittwoch: 09:00 - 19:00 Uhr</li>
                        <li>Donnerstag: 09:00 - 19:00 Uhr</li>
                        <li>Freitag: 09:00 - 19:00 Uhr</li>
                        <li>Samstag: 10:00 - 15:00 Uhr</li>
                    </List>
                </Column>

                <Column>
                    <Title>Immer auf dem Laufenden</Title>
                    <Text>
                        Folge uns auf Instagram und Facebook –<br />
                        um nichts mehr zu verpassen.
                    </Text>
                </Column>
            </Top>

            {/* ---------- Bottom Bar ---------- */}
            <Bottom>
                Copyright © {new Date().getFullYear()} TauroxMedia. All rights reserved.
            </Bottom>
        </Wrap>
    );
}

/* ---------- styled ---------- */
const Wrap = styled.footer`
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    border-top: 2px solid rgba(219, 50, 62, 0.3);
    text-align: center;
    overflow: hidden;
`;

/* ---------- Logo Divider ---------- */
const LogoDivider = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing(4)};
    padding: ${({ theme }) => theme.spacing(6)} ${({ theme }) => theme.container.gutter} 0;
`;

const Line = styled.div`
    flex: 3;
    height: 4px;
    background: linear-gradient(
            90deg,
            rgba(219, 50, 62, 0) 0%,
            rgba(219, 50, 62, 0.8) 40%,
            rgba(219, 50, 62, 0.8) 60%,
            rgba(219, 50, 62, 0) 100%
    );
`;

const Logo = styled.img`
    height: 46px;
    object-fit: contain;
    user-select: none;
    pointer-events: none;

    @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
        height: 38px;
    }
`;

/* ---------- Content ---------- */
const Top = styled.div`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    padding: ${({ theme }) => theme.spacing(8)} ${({ theme }) => theme.container.gutter};
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: ${({ theme }) => theme.spacing(6)};
    text-align: left;

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        text-align: center;
    }
`;

const Column = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing(1.5)};
`;

const Title = styled.h4`
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.md};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: ${({ theme }) => theme.spacing(1)};
`;

const Info = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.95rem;

    a {
        color: ${({ theme }) => theme.colors.text};
        text-decoration: none;
        transition: color 0.2s ease;
        &:hover {
            color: ${({ theme }) => theme.colors.primary};
        }
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        justify-content: center;
    }
`;

const Icon = styled.span`
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.primary};
`;

const List = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.9rem;
    line-height: 1.6;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  line-height: 1.6;
`;

/* ---------- Bottom Gradient Bar ---------- */
const Bottom = styled.div`
    background: linear-gradient(180deg, #DB323E 0%, #751B21 100%);
    color: ${({ theme }) => theme.colors.white};
    text-align: center;
    padding: 16px 0;
    font-size: ${({ theme }) => theme.fontSizes.sm};
    letter-spacing: 0.02em;
`;
