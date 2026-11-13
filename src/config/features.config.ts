export const FEATURES_CONFIG = {
  // Pre-wired Square deposit switch (false = frictionless Pay in Chair; true = card input)
  ENABLE_CARD_DEPOSIT: false,
  
  // Sound micro-interactions (default OFF to respect user context)
  SOUND_EFFECTS_DEFAULT: false,

  // Scheduler presentation
  TIME_PICKER_STYLE: "grouped-matrix" as "grouped-matrix" | "chips",

  // Demo fallback mode for Square APIs if live credentials not yet set in Wrangler
  ENABLE_MOCK_FALLBACK: true,
};
