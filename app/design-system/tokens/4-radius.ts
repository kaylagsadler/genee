export const radius = {
    xs: "0.5rem",       /* 8px */
    sm: "1rem",         /* 16px */
    md: "1.25rem",      /* 20px */
    lg: "1.5rem",       /* 24px */
    xl: "2rem",         /* 32px */
    xxl: "2.5rem",      /* 40px */
    xxxl: "3rem",       /* 48px */
    full: "500px",      /* Fully rounded */
}

export const responsiveRadiusOverrides: Record<string, {
    tablet?: string;
    mobile?: string;
}> = {
    md: { tablet: "1rem", mobile: "1rem" },   /* 20 → 16 → 16 */
    lg: { mobile: "1rem" },                    /* 24 → 24 → 16 */
}
