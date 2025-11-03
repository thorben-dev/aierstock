// src/components/ContactForm.jsx
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Mail, Phone, User, ChevronDown, Check, Send } from "lucide-react";

/* ---------- Custom Dropdown ---------- */
function FancySelect({ id, label, value, onChange, options, placeholder = "Bitte auswählen …", required }) {
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const ref = useRef(null);
    const selected = options.find((o) => o.value === value);

    useEffect(() => {
        const click = (e) => !ref.current?.contains(e.target) && setOpen(false);
        const esc = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", click);
        document.addEventListener("keydown", esc);
        return () => { document.removeEventListener("mousedown", click); document.removeEventListener("keydown", esc); };
    }, []);

    const onKeyDown = (e) => {
        if (!open && ["ArrowDown", " ", "Enter"].includes(e.key)) {
            e.preventDefault(); setOpen(true);
            setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));
            return;
        }
        if (!open) return;
        if (e.key === "ArrowDown") { e.preventDefault(); setActiveIndex((i) => (i + 1) % options.length); }
        if (e.key === "ArrowUp")   { e.preventDefault(); setActiveIndex((i) => (i - 1 + options.length) % options.length); }
        if (e.key === "Home")      { e.preventDefault(); setActiveIndex(0); }
        if (e.key === "End")       { e.preventDefault(); setActiveIndex(options.length - 1); }
        if (e.key === "Enter")     { e.preventDefault(); const opt = options[activeIndex]; if (opt) onChange({ target: { name: id, value: opt.value } }); setOpen(false); }
    };

    return (
        <Field as="div" ref={ref}>
            <Label htmlFor={id}>{label} {required ? <Req>*</Req> : null}</Label>
            <SelectWrap>
                <SelectButton
                    id={id}
                    role="combobox"
                    aria-controls={`${id}-listbox`}
                    aria-expanded={open}
                    aria-haspopup="listbox"
                    tabIndex={0}
                    onClick={() => setOpen((o) => !o)}
                    onKeyDown={onKeyDown}
                    data-open={open || undefined}
                >
                    <span className="value">{selected?.label ?? <span className="placeholder">{placeholder}</span>}</span>
                    <ChevronDown size={16} aria-hidden />
                </SelectButton>

                {open && (
                    <Dropdown role="listbox" id={`${id}-listbox`}>
                        {options.map((opt, i) => {
                            const isSel = opt.value === value;
                            return (
                                <Option
                                    key={opt.value}
                                    id={`${id}-opt-${i}`}
                                    role="option"
                                    aria-selected={isSel}
                                    onMouseEnter={() => setActiveIndex(i)}
                                    onClick={() => { onChange({ target: { name: id, value: opt.value } }); setOpen(false); }}
                                >
                                    <span>{opt.label}</span>
                                    {isSel ? <Check size={16} /> : null}
                                </Option>
                            );
                        })}
                    </Dropdown>
                )}
            </SelectWrap>
        </Field>
    );
}

/* ---------- Form ---------- */
export default function ContactForm({ onSubmit }) {
    const [data, setData] = useState({ name: "", email: "", phone: "", area: "", note: "" });
    const [sending, setSending] = useState(false);

    const update = (e) => setData((d) => ({ ...d, [e.target.name || e.target.id]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        await new Promise((r) => setTimeout(r, 650)); // <- später API call
        setSending(false);
        onSubmit?.(data);
        alert("Danke! Wir melden uns schnellstmöglich.");
        setData({ name: "", email: "", phone: "", area: "", note: "" });
    };

    return (
        <Wrap onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
            <PanelGlow />
            <HeaderRow>
                <h3 id="contact-form-heading">Kontakt</h3>
                <p>Wir freuen uns auf deine Anfrage.</p>
            </HeaderRow>

            {/* 12-col layout */}
            <Grid>
                <Cell $col="1 / span 4" $colTablet="1 / span 3" $colMobile="1 / -1">
                    <Field>
                        <Label htmlFor="name">Name <Req>*</Req></Label>
                        <IconInput>
                            <Input id="name" name="name" placeholder="Max Mustermann" value={data.name} onChange={update} required />
                            <Ico><User size={16} /></Ico>
                        </IconInput>
                    </Field>
                </Cell>

                <Cell $col="5 / span 4" $colTablet="4 / span 3" $colMobile="1 / -1">
                    <Field>
                        <Label htmlFor="email">E-Mail <Req>*</Req></Label>
                        <IconInput>
                            <Input id="email" name="email" type="email" placeholder="max@beispiel.de" value={data.email} onChange={update} required />
                            <Ico><Mail size={16} /></Ico>
                        </IconInput>
                    </Field>
                </Cell>

                <Cell $col="9 / span 4" $colTablet="1 / span 6" $colMobile="1 / -1">
                    <Field>
                        <Label htmlFor="phone">Telefonnummer</Label>
                        <IconInput>
                            <Input id="phone" name="phone" placeholder="+49 152 234 567 89" value={data.phone} onChange={update} />
                            <Ico><Phone size={16} /></Ico>
                        </IconInput>
                    </Field>
                </Cell>

                <Cell $col="1 / span 4" $colTablet="1 / span 6" $colMobile="1 / -1">
                    <FancySelect
                        id="area"
                        label="Bereich"
                        value={data.area}
                        onChange={update}
                        required
                        options={[
                            { value: "Foto", label: "Foto" },
                            { value: "Video", label: "Video" },
                            { value: "Academy", label: "Academy" },
                            { value: "Marketing", label: "Marketing" },
                            { value: "Wedding", label: "Wedding" },
                        ]}
                    />
                </Cell>

                <Cell $col="5 / span 8" $colTablet="1 / span 6" $colMobile="1 / -1">
                    <Field>
                        <Label htmlFor="note">Notiz</Label>
                        <Textarea id="note" name="note" rows="4" placeholder="Erzähl uns kurz, worum es geht …" value={data.note} onChange={update} />
                    </Field>
                </Cell>

                <Cell $col="1 / -1" $colTablet="1 / -1" $colMobile="1 / -1">
                    <Actions>
                        <Button type="submit" disabled={sending}>
                            {sending ? "Senden …" : "Anfrage abschicken"} <Send size={16} />
                        </Button>
                    </Actions>
                </Cell>
            </Grid>
        </Wrap>
    );
}

/* ---------- Styles ---------- */
const Wrap = styled.form`
    position: relative;
    background:
            radial-gradient(1200px 300px at 60% -20%, rgba(255,0,0,0.18), transparent 60%),
            linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.03));
    border: 1px solid ${({ theme }) => theme.utils.alpha("#ffffff", 0.09)};
    border-radius: 22px;
    padding: ${({ theme }) => theme.spacing(5)};
    backdrop-filter: blur(6px);
    box-shadow: 0 24px 60px rgba(0,0,0,.45);
    overflow: visible; /* Dropdown darf überstehen */
    box-sizing: border-box;
`;

const PanelGlow = styled.div`
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: 22px;
    padding: 1px;
    background: linear-gradient(135deg, rgba(255,255,255,.18), rgba(255,255,255,.02));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
`;

const HeaderRow = styled.div`
    margin-bottom: ${({ theme }) => theme.spacing(3)};
    h3 {
        margin: 0;
        color: ${({ theme }) => theme.colors.white};
        font-size: clamp(14px, 2vw, 16px);
        letter-spacing: .12em;
        text-transform: uppercase;
    }
    p { margin: 6px 0 0; color: ${({ theme }) => theme.colors.textMuted}; }
`;

/* 12-col Grid, mit klaren Spannen */
const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: ${({ theme }) => theme.spacing(3)};
`;

const Cell = styled.div`
    min-width: 0;
    grid-column: ${({ $col }) => $col || "1 / -1"};

    @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
        grid-column: ${({ $colTablet }) => $colTablet || "1 / -1"};
        grid-template-columns: repeat(6, minmax(0, 1fr));
    }
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
        grid-column: ${({ $colMobile }) => $colMobile || "1 / -1"};
    }
`;

const Field = styled.label`
    position: relative;
    display: grid;
    gap: 8px;
    min-width: 0;
`;

const Label = styled.span`
    font-size: ${({ theme }) => theme.fontSizes.sm};
    color: ${({ theme }) => theme.utils.alpha("#fff", 0.75)};
    line-height: 1.1;
`;
const Req = styled.sup` color: ${({ theme }) => theme.colors.primary}; margin-left: 4px; `;

const BaseBox = `
  width: 100%;
  box-sizing: border-box;
  border-radius: 14px;
  background: rgba(12,12,12,.35);
  border: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(4px);
  color: #fff;
  transition: box-shadow .18s ease, border-color .18s ease, background .2s ease;
  outline: none;

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.utils.alpha("#ff3d3d", .25)};
    background: rgba(16,16,16,.52);
  }
  &::placeholder { color: ${({ theme }) => theme.utils.alpha("#fff", .45)}; }
`;

const Input = styled.input`${BaseBox}; height: 52px; padding: 0 14px;`;
const Textarea = styled.textarea`${BaseBox}; padding: 12px 14px; resize: vertical; min-height: 120px;`;

const IconInput = styled.div`
    position: relative;
    display: grid;
    align-items: center;
    & > input { padding-left: 38px; }
`;

const Ico = styled.span`
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textMuted}; pointer-events: none; display: inline-flex;
`;

/* Select */
const SelectWrap = styled.div` position: relative; `;
const SelectButton = styled.button`
    ${BaseBox};
    height: 52px;
    padding: 0 14px;
    display: inline-flex; width: 100%;
    align-items: center; justify-content: space-between;
    cursor: pointer;

    .value { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .placeholder { color: ${({ theme }) => theme.utils.alpha("#fff", .45)}; }

    &[data-open] {
        border-color: ${({ theme }) => theme.colors.primary};
        box-shadow: 0 0 0 3px ${({ theme }) => theme.utils.alpha("#ff3d3d", .25)};
    }
`;
const Dropdown = styled.ul`
    position: absolute; top: calc(100% + 8px); left: 0; right: 0; z-index: 50;
    max-height: 260px; overflow: auto; padding: 6px; list-style: none;
    border-radius: 14px; background: rgba(14,14,14,.96);
    border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 18px 50px rgba(0,0,0,.5);
`;
const Option = styled.li`
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 10px 12px; border-radius: 10px; cursor: pointer; color: #fff;
    transition: background .15s ease, transform .05s ease;
    &:hover { background: rgba(255,255,255,.06); }
    &:active { transform: scale(.995); }
`;

const Actions = styled.div` display: flex; justify-content: end; `;
const Button = styled.button`
    display: inline-flex; align-items: center; gap: 8px; height: 52px;
    border-radius: 14px; padding: 0 18px; border: 1px solid ${({ theme }) => theme.utils.alpha("#fff", .16)};
    background: ${({ theme }) => theme.gradients.primaryFooter}; color: ${({ theme }) => theme.colors.white};
    cursor: pointer; transition: transform .15s ease, box-shadow .2s ease, opacity .2s ease;
    &:hover { transform: translateY(-1px); box-shadow: 0 14px 32px rgba(0,0,0,.4); }
    &:disabled { opacity: .6; cursor: default; transform: none; box-shadow: none; }
`;
