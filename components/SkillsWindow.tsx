import { WindowFrame } from "./WindowFrame";
import styles from "./SkillsWindow.module.css";

/** The skills in github.com/DylanTombs/dylan-skills, by plugin. */
const PLUGINS = [
  {
    name: "dylan-skills",
    skills: [["dream", "fact-checks the agent's memory"]],
  },
  {
    name: "dylan-dev",
    skills: [
      ["ticket-writer", "one ticket, one commit"],
      ["pr-writer", "descriptions a newcomer can follow"],
      ["review-writer", "findings by severity"],
      ["tdd", "failing test first"],
      ["docs-writer", "short, concrete docs"],
    ],
  },
  {
    name: "dylan-security",
    skills: [
      ["least-privilege", "trims unused permissions"],
      ["security-fix", "proves the exploit, then fixes it"],
      ["agent-drift", "a lockfile for the agent's tools"],
    ],
  },
] as const;

export function SkillsWindow() {
  return (
    <WindowFrame>
      <div className={styles.body}>
        {PLUGINS.map(({ name, skills }) => (
          <div key={name}>
            <p>{name}</p>
            <dl>
              {skills.map(([skill, summary]) => (
                <div key={skill}>
                  <dt>{skill}</dt>
                  <dd>{summary}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </WindowFrame>
  );
}
