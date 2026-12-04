import { Easing } from "remotion";

export const COLORS = {
  night: "#15100c",
  cocoa: "#2a1d14",
  gold: "#c9a462",
  goldLight: "#ecd39c",
  goldDeep: "#8a6331",
  silver: "#d9d9db",
  silverDeep: "#8e8f93",
  paper: "#f1e5d6",
  paperDeep: "#e2cfb8",
  ink: "#7d5c37",
};

export const FONTS = {
  display: "'Italiana', serif",
  serif: "'Cormorant Garamond', serif",
  sans: "'Jost', sans-serif",
};

export const GOLD_TEXT =
  "linear-gradient(180deg, #ecd39c 0%, #c9a462 40%, #8a6331 62%, #d7b677 100%)";
export const SILVER_TEXT =
  "linear-gradient(180deg, #ffffff 0%, #d4d4d6 40%, #8e8f93 62%, #e9e9ea 100%)";

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

export const clampOpts = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
