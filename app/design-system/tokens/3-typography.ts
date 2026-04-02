export const fontFamily = {
    primary: "'Helvetica', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
    display: "'Broadsheet LDO', Georgia, 'Times New Roman', serif",
} as const;

export const fontWeight = {
    light: 300,
    regular: 400,
    bold: 700,
} as const;

export const fontSize = {
    "display-xl": "5.5rem",      /* 88px */
    "display-lg": "4.5rem",      /* 72px */
    "heading-xl": "3.75rem",     /* 60px */
    "heading-lg": "3.5rem",      /* 56px */
    "heading-md": "2.5rem",      /* 40px */
    "heading-sm": "2rem",        /* 32px */
    "heading-xs": "1.5rem",      /* 24px */
    "heading-xxs": "1.25rem",    /* 20px */
    "body-lg": "1.125rem",       /* 18px */
    "body-md": "1rem",           /* 16px */
    "body-sm": "0.875rem",       /* 14px */
    "body-xs": "0.75rem",        /* 12px */
} as const;

export const responsiveFontSizeOverrides: Record<string, {
    tablet?: string;
    mobile?: string;
}> = {
    "display-xl":  { tablet: "4.5rem",   mobile: "3.75rem"  },  /* 88 → 72 → 60 */
    "display-lg":  { tablet: "4rem",     mobile: "3rem"     },  /* 72 → 64 → 48 */
    "heading-xl":  { tablet: "3.5rem",   mobile: "2rem"     },  /* 60 → 56 → 32 */
    "heading-lg":  { tablet: "2.5rem",   mobile: "1.75rem"  },  /* 56 → 40 → 28 */
    "heading-md":  { tablet: "2rem",     mobile: "1.5rem"   },  /* 40 → 32 → 24 */
    "heading-sm":  { tablet: "1.5rem",   mobile: "1.25rem"  },  /* 32 → 24 → 20 */
    "heading-xs":  { tablet: "1.375rem", mobile: "1.125rem" },  /* 24 → 22 → 18 */
    "heading-xxs": {                     mobile: "0.875rem" },  /* 20 → 20 → 14 */
    "body-lg":     {                     mobile: "1rem"     },  /* 18 → 18 → 16 */
    "body-md":     {                     mobile: "0.875rem" },  /* 16 → 16 → 14 */
    "body-sm":     {                     mobile: "0.75rem"  },  /* 14 → 14 → 12 */
    "body-xs":     {                     mobile: "0.6875rem"},  /* 12 → 12 → 11 */
};

export const lineHeight = {
    tight: 0.95,
    small: 1.1,
    normal: 1.2,
    relaxed: 1.5,
} as const;

export type TypeStyle = {
    fontFamily: string;
    fontSize: string;
    fontWeight: number;
    lineHeight: number;
    letterSpacing: string;
};

type LineHeightKey = keyof typeof lineHeight;

function typeStyle(
    size: keyof typeof fontSize,
    weight: keyof typeof fontWeight,
    lineHeightKey: LineHeightKey = "relaxed",
    letterSpacing: string = "-0.015em",
    family: keyof typeof fontFamily = "primary",
): TypeStyle {
    return {
        fontFamily: fontFamily[family],
        fontSize: `var(--font-size-${size})`,
        fontWeight: fontWeight[weight],
        lineHeight: lineHeight[lineHeightKey],
        letterSpacing: letterSpacing,
    };
}

export const typeStyles: Record<string, TypeStyle> = {
    "display-d1": typeStyle("display-xl", "bold", "tight"),
    "display-d2": typeStyle("display-lg", "bold", "tight"),

    "heading-default-h1": typeStyle("heading-xl", "regular", "normal", "-0.015em", "display"),
    "heading-default-h2": typeStyle("heading-lg", "regular", "normal"),
    "heading-default-h3": typeStyle("heading-md", "regular", "normal"),
    "heading-default-h4": typeStyle("heading-sm", "regular", "normal"),
    "heading-default-h5": typeStyle("heading-xs", "regular", "relaxed"),
    "heading-default-h6": typeStyle("heading-xxs", "regular", "relaxed"),
    "heading-strong-h1": typeStyle("heading-xl", "bold", "normal", "-0.015em", "display"),
    "heading-strong-h2": typeStyle("heading-lg", "bold", "small"),
    "heading-strong-h3": typeStyle("heading-md", "bold", "normal"),
    "heading-strong-h4": typeStyle("heading-sm", "bold", "normal"),
    "heading-strong-h5": typeStyle("heading-xs", "bold", "normal"),
    "heading-strong-h6": typeStyle("heading-xxs", "bold", "relaxed"),

    "body-light-b1": typeStyle("body-lg", "light", "relaxed"),
    "body-light-b2": typeStyle("body-md", "light", "relaxed"),
    "body-light-b3": typeStyle("body-sm", "light", "relaxed"),
    "body-light-b4": typeStyle("body-xs", "light", "relaxed"),
    "body-default-b1": typeStyle("body-lg", "regular", "relaxed"),
    "body-default-b2": typeStyle("body-md", "regular", "relaxed"),
    "body-default-b3": typeStyle("body-sm", "regular", "relaxed"),
    "body-default-b4": typeStyle("body-xs", "regular", "relaxed"),
    "body-strong-b1": typeStyle("body-lg", "bold", "relaxed"),
    "body-strong-b2": typeStyle("body-md", "bold", "relaxed"),
    "body-strong-b3": typeStyle("body-sm", "bold", "relaxed"),
    "body-strong-b4": typeStyle("body-xs", "bold", "relaxed"),
};
