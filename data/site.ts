import { meta } from "./cv";

export interface SiteLink {
  readonly label: string;
  readonly href: string;
  /** Left out of the header on phones, where there is no room for it. */
  readonly wideOnly?: boolean;
}

export const NAV_LINKS: readonly SiteLink[] = [
  { label: "Work", href: "#work-experience" },
  { label: "Newsletter", href: "#newsletter", wideOnly: true },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const CONNECT_LINKS: readonly SiteLink[] = [
  { label: "GitHub", href: meta.github },
  { label: "LinkedIn", href: meta.linkedin },
  { label: "Email", href: `mailto:${meta.email}` },
];
