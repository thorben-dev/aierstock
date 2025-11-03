// src/theme.js
const px = v => `${v}px`;
const rem = v => `${(v / 16).toFixed(4)}rem`;
const alpha = (hex, a) => {
    const h = hex.replace('#', '');
    const bigint = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const theme = {
    // Farben
    colors: {
        background: '#222222',
        surface: '#292929',
        primary: '#DB323E',
        primaryDark: '#751B21',
        white: '#FFFFFF',
        text: alpha('#FFFFFF', 0.90),
        textMuted: alpha('#FFFFFF', 0.50),
        border: alpha('#FFFFFF', 0.12),
    },

    // Verläufe
    gradients: {
        primaryFooter: 'linear-gradient(180deg, #DB323E 0%, #751B21 100%)',
    },

    // Typografie (Heading jetzt: "FFF Tusj")
    fonts: {
        heading: '"FFF Tusj", system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, sans-serif',
        body: '"Inter", system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
    fontWeights: {
        regular: 400,
        medium: 500,
        bold: 700,
    },
    // Größen: base 16
    fontSizes: {
        xs: rem(12),
        sm: rem(14),
        md: rem(16),      // Body
        lg: rem(18),
        xl: rem(20),
        h4: rem(24),
        h3: rem(32),
        h2: rem(40),
        h1: rem(56),
    },
    lineHeights: {
        tight: 1.15,
        snug: 1.3,
        normal: 1.5,
        body: 26 / 16,    // 1.625
        h: 34 / 24,       // 1.416
    },
    letterSpacings: {
        tight: '-0.01em',
        normal: '0',
        wide: '0.02em',
    },

    // Abstände & Layout
    spacing: n => rem(4 * n),
    radii: {
        none: 0,
        sm: px(4),
        md: px(8),
        lg: px(12),
        xl: px(16),
        pill: 9999,
    },
    shadows: {
        sm: '0 1px 2px rgba(0,0,0,0.25)',
        md: '0 4px 12px rgba(0,0,0,0.28)',
        lg: '0 8px 24px rgba(0,0,0,0.32)',
        focus: '0 0 0 3px rgba(219,50,62,0.45)',
    },
    borders: {
        hairline: `1px solid ${alpha('#FFFFFF', 0.12)}`,
    },
    breakpoints: {
        xs: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        xxl: '1536px',
    },
    container: {
        max: '1200px',
        gutter: rem(24),
    },

    // Layering für Header/Drawer/Modals
    zIndices: {
        base: 0,
        header: 9999,
        overlay: 9998,
        drawer: 9999,
        modal: 10000,
        tooltip: 11000,
    },

    // Helper
    utils: { px, rem, alpha },
};

export default theme;
