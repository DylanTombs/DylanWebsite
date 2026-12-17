import { PhotoWindow } from "./PhotoWindow";
import { SimulationGrid } from "./SimulationGrid";
import { SkillsWindow } from "./SkillsWindow";
import { TabbedShowcase, type ShowcaseItem } from "./TabbedShowcase";
import styles from "./ProjectTabs.module.css";

const PROJECTS: readonly ShowcaseItem[] = [
  {
    id: "self-mcp",
    name: "Self-maintaining MCP.",
    role: "Open source, team of three",
    description:
      "A team of AI agents that keeps MCP servers working as the APIs behind them change. It watches how agents use a server and what changed in its API, reports what to fix, then writes the fixes as a draft PR for a person to review.",
    stats: [
      { value: "10", label: "CLI commands" },
      { value: "108s", label: "Demo fix run" },
    ],
    tools: ["TypeScript", "MCP", "LangChain.js"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/Dylan-Will-Leo/self-maintaining-mcp",
    },
    media: (
      <PhotoWindow name="Self-maintaining MCP command line" images={["/projects/self-mcp.jpg"]} />
    ),
  },
  {
    id: "dylan-skills",
    name: "dylan-skills.",
    role: "Open source",
    description:
      "How I work, packaged so a coding agent works that way too. Skills for planning, testing, reviewing and securing code, installed as a set or one at a time.",
    stats: [
      { value: "9", label: "Skills" },
      { value: "3", label: "Plugins" },
    ],
    tools: ["Python", "Claude Code"],
    link: { label: "View on GitHub", href: "https://github.com/DylanTombs/dylan-skills" },
    media: <SkillsWindow />,
  },
  {
    id: "simulations",
    name: "Maths simulations.",
    role: "Open source",
    description:
      "Chaos, waves, galaxies and fractals, simulated from scratch in NumPy and animated with Matplotlib. Most start from a few lines of maths and end up somewhere you wouldn't guess, and every one renders with a single command.",
    stats: [
      { value: "11", label: "Simulations" },
      { value: "100,000", label: "Slime mould agents" },
      { value: "40", label: "Pendulums" },
    ],
    tools: ["Python", "NumPy", "Matplotlib"],
    link: { label: "View on GitHub", href: "https://github.com/DylanTombs/maths-simulations" },
    media: <SimulationGrid />,
  },
];

export function ProjectTabs() {
  return (
    <section className={styles.section}>
      <TabbedShowcase items={PROJECTS} />
    </section>
  );
}
