import type { Stat } from "@/components/StatList";

export interface WorkItem {
  /** Also the link target: /#bath-hack scrolls here and opens that entry. */
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly description: string;
  readonly stats: readonly Stat[];
  readonly tools: readonly string[];
  readonly images?: readonly string[];
}

export const workItems: readonly WorkItem[] = [
  {
    id: "cognisses",
    name: "Cognisses.",
    role: "Software Engineer",
    description:
      "Led the React migration of a production report-generation system and built an MCP server grounding AI-assisted data discovery in live company data.",
    stats: [
      { value: "680,000+", label: "Users" },
      { value: "30%", label: "Execution time cut" },
      { value: "20", label: "Engineers using MCP server" },
    ],
    tools: ["C++", "Azure", "Docker", "React"],
  },
  {
    id: "bath-hack",
    name: "Bath Hack.",
    role: "1st place, 2026",
    description:
      "Won 1st place engineering a multi-agent hospital simulation, where doctors and patients were distinct LLM-powered agents making decisions under configurable stress conditions. Every agent ran in the simulation loop over WebSockets, keeping a single source of truth for hospital state independent of AI response time.",
    stats: [
      { value: "500ms", label: "Fixed tick rate" },
      { value: "5+", label: "Agent types" },
      { value: "1st", label: "Bath Hack 2026" },
    ],
    tools: ["Python", "Terraform"],
    images: ["/projects/bath-hack-2.png", "/projects/bath-hack-3.jpg", "/projects/bath-hack-1.png"],
  },
  {
    id: "deeplearnhs",
    name: "DeepLearnHS.",
    role: "Software Engineer",
    description:
      "Built an internal AI tooling pipeline improving agent suggestion consistency across a dozen repos, and migrated infrastructure to Terraform.",
    stats: [
      { value: "24%", label: "Acceptance rate increase" },
      { value: "158", label: "PRs improved" },
      { value: "15", label: "Azure services migrated" },
    ],
    tools: ["Python", "Terraform", "CI/CD Production", "Git"],
  },
];
