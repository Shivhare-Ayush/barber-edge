export interface ThemeTokens {
  name: string;
  id: string;
  colors: {
    bgPrimary: string;
    bgSurface: string;
    bgCard: string;
    borderSubtle: string;
    accentAmber: string;
    accentGold: string;
    textPrimary: string;
    textMuted: string;
  };
  typography: {
    fontSerif: string;
    fontDisplay: string;
    fontSans: string;
  };
}

export const THEMES: Record<string, ThemeTokens> = {
  speakeasy: {
    name: "Speakeasy Atelier (Baseline Luxury)",
    id: "speakeasy",
    colors: {
      bgPrimary: "#121214",
      bgSurface: "#18181b",
      bgCard: "#202024",
      borderSubtle: "#27272a",
      accentAmber: "#d97706",
      accentGold: "#f59e0b",
      textPrimary: "#fafafa",
      textMuted: "#a1a1aa",
    },
    typography: {
      fontSerif: "'Playfair Display', Georgia, serif",
      fontDisplay: "'Cinzel', serif",
      fontSans: "'Plus Jakarta Sans', system-ui, sans-serif",
    },
  },
  minimalist: {
    name: "Brutalist Monochrome",
    id: "minimalist",
    colors: {
      bgPrimary: "#09090b",
      bgSurface: "#141416",
      bgCard: "#1c1c1f",
      borderSubtle: "#2e2e33",
      accentAmber: "#d4d4d8",
      accentGold: "#ffffff",
      textPrimary: "#ffffff",
      textMuted: "#a1a1aa",
    },
    typography: {
      fontSerif: "'Playfair Display', Georgia, serif",
      fontDisplay: "'Playfair Display', serif",
      fontSans: "'Plus Jakarta Sans', system-ui, sans-serif",
    },
  },
};

export const ACTIVE_THEME: ThemeTokens = THEMES.speakeasy;

/**
 * Synchronize ACTIVE_THEME tokens onto :root CSS custom properties so
 * swapping ACTIVE_THEME updates the entire application at runtime.
 */
export function applyThemeTokens(theme: ThemeTokens = ACTIVE_THEME): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--bg-primary", theme.colors.bgPrimary);
  root.style.setProperty("--bg-surface", theme.colors.bgSurface);
  root.style.setProperty("--bg-card", theme.colors.bgCard);
  root.style.setProperty("--border-subtle", theme.colors.borderSubtle);
  root.style.setProperty("--accent-amber", theme.colors.accentAmber);
  root.style.setProperty("--accent-gold", theme.colors.accentGold);
  root.style.setProperty("--text-primary", theme.colors.textPrimary);
  root.style.setProperty("--text-muted", theme.colors.textMuted);
  root.style.setProperty("--font-serif", theme.typography.fontSerif);
  root.style.setProperty("--font-display", theme.typography.fontDisplay);
  root.style.setProperty("--font-sans", theme.typography.fontSans);
}
