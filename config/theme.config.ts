import type { ThemeConfig } from "../lib/types";

export const theme: ThemeConfig = {
  preset: "atelier",
  defaultMode: "dark",
  allowSwitching: true,
  corners: "sharp",
  presets: {
    atelier: { deck: "#0F3948", deckDeep: "#0A2A36", deckInk: "#EFEBE1", accent: "#FFB000", gold: "#F2BD5A", volt: "#F7D838", core: "#4C7A2C" },
    cobalt: { deck: "#14264F", deckDeep: "#0D1A38", deckInk: "#EEF0F6", accent: "#FACC15", gold: "#E9C46A", volt: "#FACC15", core: "#1D4ED8" },
    graphite: { deck: "#202227", deckDeep: "#16171B", deckInk: "#F1F1EF", accent: "#F7D838", gold: "#D9C7A0", volt: "#F7D838", core: "#44515C" },
  },
};
