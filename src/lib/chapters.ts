/**
 * The page is told as a set of chapters. Each has its own accent colour, which
 * sections pick up through the `--ch` CSS variable (see `.ch-*` in globals.css).
 */
export interface Chapter {
  id: string;
  label: string;
  index: string;
  accent: string;
}

export const CHAPTERS: Chapter[] = [
  { id: "home", label: "Hello", index: "00", accent: "#FF5A1F" },
  { id: "about", label: "About", index: "01", accent: "#FF5A1F" },
  { id: "work", label: "Built at work", index: "02", accent: "#FFB224" },
  { id: "skills", label: "Skills", index: "03", accent: "#4FE3C1" },
  { id: "projects", label: "Projects", index: "04", accent: "#FF7A90" },
  { id: "experience", label: "Experience", index: "05", accent: "#FF5A1F" },
  { id: "learning", label: "Learning", index: "06", accent: "#FFB224" },
  { id: "connect", label: "Contact", index: "07", accent: "#FF5A1F" },
];
