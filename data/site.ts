import { meta } from "./cv";

export interface SiteLink {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly SiteLink[] = [
  { label: "Work", href: "#work-experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const CONNECT_LINKS: readonly SiteLink[] = [
  { label: "GitHub", href: meta.github },
  { label: "LinkedIn", href: meta.linkedin },
  { label: "Email", href: `mailto:${meta.email}` },
];
