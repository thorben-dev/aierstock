// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
import theme from "./theme";
import "./fonts.css";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutUs";
import StatsSection from "./components/Statistics";
import MapSection from "./components/MapSection";
import TestimonialsSection from "./components/Customer";
import BlogSection from "./components/Blog";
import Footer from "./components/Footer";
import ClientsMarqueeSection from "./components/ClientsMarquee";
import WhatsAppButton from "./components/WhatsAppButton"; // ✅ Floating Button

// Seiten
import LeistungenPage from "./pages/Services";
import GeschichtePage from "./pages/History"; // ✅ neu
import TeamPage from "./pages/Team";          // ✅ neu hinzugefügt

// ----------------- Layout -----------------
const HEADER_H = 92;

const AppShell = styled.div`
    min-height: 100vh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
`;

const Main = styled.main``;

const Section = styled.section`
    max-width: ${({ theme }) => theme.container.max};
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.container.gutter};
    color: ${({ theme }) => theme.colors.text};
`;

const Page = ({ children }) => (
    <Section style={{ paddingTop: `${HEADER_H}px`, paddingBottom: theme.utils.rem(32) }}>
        {children}
    </Section>
);

// ----------------- Pages -----------------
const Home = () => (
    <>
        <Hero />

        <ClientsMarqueeSection />

        <AboutSection />

        {/* Stats (Count-Up) */}
        <Section style={{ paddingTop: theme.utils.rem(40), paddingBottom: theme.utils.rem(12) }}>
            <StatsSection />
        </Section>

        {/* Karte / Wir auf Achse */}
        <Section style={{ paddingTop: theme.utils.rem(24), paddingBottom: theme.utils.rem(24) }}>
            <MapSection />
        </Section>

        {/* Testimonials / Kundenstimmen */}
        <Section style={{ paddingTop: theme.utils.rem(56), paddingBottom: theme.utils.rem(56) }}>
            <TestimonialsSection />
        </Section>

        {/* Blog / Was geht bei uns */}
        <Section style={{ paddingTop: theme.utils.rem(40), paddingBottom: theme.utils.rem(56) }}>
            <BlogSection />
        </Section>
    </>
);

// Platzhalter nur noch für Kontakt – Team läuft jetzt über TeamPage
const Kontakt = () => (
    <Page>
        <h2>Kontakt</h2>
        <p>Schreib uns oder komm einfach vorbei – wir freuen uns auf dich!</p>
    </Page>
);

// ----------------- App -----------------
export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <BrowserRouter>
                <AppShell>
                    <Header />

                    <Main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/leistungen" element={<LeistungenPage />} /> {/* ✅ Leistungen-Seite */}
                            <Route path="/team" element={<TeamPage />} />             {/* ✅ Team-Seite */}
                            <Route path="/geschichte" element={<GeschichtePage />} /> {/* ✅ Geschichte-Seite */}
                            <Route path="/kontakt" element={<Kontakt />} />
                        </Routes>
                    </Main>

                    <Footer />

                    {/* ✅ Floating WhatsApp Button global */}
                    <WhatsAppButton />
                </AppShell>
            </BrowserRouter>
        </ThemeProvider>
    );
}
