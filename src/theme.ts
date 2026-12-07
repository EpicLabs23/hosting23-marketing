import { loadFont as loadAnek } from "@remotion/google-fonts/AnekBangla";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: DISPLAY } = loadAnek("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["bengali", "latin"],
});

export const { fontFamily: MONO } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const C = {
  paper: "#F4F5F2",
  card: "#FFFFFF",
  ink: "#0F1C1B",
  muted: "#7C8784",
  line: "#DDE3E1",
  orange: "#FF6F3C",
  orangeDeep: "#D34E1D",
  teal: "#0B6E68",
  good: "#2F8F5B",
  warn: "#C9971A",
  bad: "#C14343",
  night: "#0E1513",
  nightLine: "#22302C",
};

export const FPS = 30;
export const W = 1080;
export const H = 1350;
