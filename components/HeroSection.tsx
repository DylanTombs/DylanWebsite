import Link from "next/link";

import { CONNECT_LINKS } from "@/data/site";
import { ProjectRing } from "./hero-ring/ProjectRing";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <h1 className={styles.name}>
        <span>Dylan</span> <span>Tombs.</span>
      </h1>
      <div className={styles.ring}>
        <ProjectRing />
      </div>
      <div className={styles.footer}>
        <p>Software Engineer · CS &amp; Mathematics, University of Bath</p>
        <div className={styles.links}>
          {CONNECT_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
