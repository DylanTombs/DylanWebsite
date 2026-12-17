"use client";

import { useEffect, useState } from "react";

import { PillList } from "./Pill";
import type { Stat } from "./StatList";
import styles from "./TabbedShowcase.module.css";

export interface ShowcaseItem {
  /** Also the link target: /#bath-hack scrolls here and opens that entry. */
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly description: string;
  readonly stats: readonly Stat[];
  readonly tools: readonly string[];
  readonly link?: { readonly label: string; readonly href: string };
  readonly media?: React.ReactNode;
}

interface TabbedShowcaseProps {
  readonly items: readonly ShowcaseItem[];
}

/** Names on the left; the chosen one's details on the right. */
export function TabbedShowcase({ items }: TabbedShowcaseProps) {
  const [activeId, setActiveId] = useState(items[0].id);
  const active = items.find(({ id }) => id === activeId) ?? items[0];

  // The browser scrolls to the link target itself; this opens the matching entry.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (items.some((item) => item.id === id)) setActiveId(id);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items]);

  const open = (id: string) => {
    setActiveId(id);
    // Keeps the URL in step, so following a link to the previous entry still opens it.
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <div className={styles.columns} data-showcase="">
      {items.map(({ id }) => (
        <span key={id} id={id} className={styles.target} aria-hidden="true" />
      ))}
      <h2 className={styles.names}>
        {items.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            className={styles.name}
            aria-pressed={id === active.id}
            onClick={() => open(id)}
          >
            {name}
          </button>
        ))}
      </h2>

      <div key={active.id} className={styles.detail} aria-live="polite">
        {active.media}
        <div className={styles.text}>
          <div>
            <p className={styles.role}>{active.role}</p>
            <p className={styles.description}>{active.description}</p>
          </div>
          <div className={styles.facts}>
            <dl className={styles.stats}>
              {active.stats.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <PillList items={active.tools} />
            {active.link && (
              <a href={active.link.href} target="_blank" rel="noopener noreferrer">
                {active.link.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
