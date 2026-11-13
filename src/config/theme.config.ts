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
      accentAmber: "#e4e4e7",
      accentGold: "#ffffff",
      textPrimary: "#ffffff",
      textMuted: "#71717a",
    },
    typography: {
      fontSerif: "'Playfair Display', Georgia, serif",
      fontDisplay: "'Playfair Display', serif",
      fontSans: "'Plus Jakarta Sans', system-ui, sans-serif",
    },
  },
};

export const ACTIVE_THEME: ThemeTokens = THEMES.speakeasy;
