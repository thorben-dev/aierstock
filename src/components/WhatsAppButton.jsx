import React from "react";
import styled, { keyframes } from "styled-components";

const WhatsAppSVG = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="26"
        height="26"
        aria-hidden="true"
    >
        <path
            fill="currentColor"
            d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.7 5.9L4 29l8.4-2.5c1.8 1 3.8 1.6 5.6 1.6 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-1.7 0-3.4-.5-4.8-1.3l-.4-.2-5 1.5 1.6-4.9-.3-.4C6.5 18.3 6 16.7 6 15c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10zm5.3-7.5c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.1c-.2.1-.3.2-.7 0s-1.4-.5-2.6-1.6c-1-.9-1.6-2-1.8-2.4s0-.5.1-.7c.1-.1.3-.3.4-.5.2-.2.3-.4.5-.7.2-.3.1-.5 0-.7s-.7-1.8-.9-2.4c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.3c.2.3 2.3 3.6 5.5 5 3.2 1.4 3.2.9 3.8.9s1.9-.7 2.1-1.4c.2-.7.2-1.3.1-1.4-.1-.2-.2-.2-.5-.4z"
        />
    </svg>
);

export default function WhatsAppButton({
                                           phone = "4973864659986",
                                           message = "Servus! Ich hätte eine Frage zu euren Leistungen 😊",
                                       }) {
    const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    return (
        <FloatingBtn
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Chat starten"
        >
            <IconWrap>
                <WhatsAppSVG />
            </IconWrap>
        </FloatingBtn>
    );
}

/* ---------- styled ---------- */

// sanftes Pulsieren (optional, subtil)
const pulse = keyframes`
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(219,50,62, 0.4); }
  50% { transform: scale(1.05); box-shadow: 0 0 0 12px rgba(219,50,62, 0); }
`;

const FloatingBtn = styled.a`
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: ${({ theme }) => theme.zIndices.tooltip};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  color: white;
  background: ${({ theme }) => theme.gradients.primaryFooter};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s ease, box-shadow 0.25s ease;

  animation: ${pulse} 2.8s ease-in-out infinite;

  &:hover {
    transform: translateY(-3px) scale(1.06);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const IconWrap = styled.span`
    display: grid;
    place-items: center;
    svg {
        width: 34px;
        height: 34px;
        color: #fff;
    }
`;
