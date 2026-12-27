import { meta } from "@/data/cv";
import { CONNECT_LINKS } from "@/data/site";
import { ProjectCollage } from "./ProjectCollage";
import styles from "./HeroSection.module.css";

/** The project collage under a strip of light, with the name running behind it. */
export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.collage}>
        <div className={styles.light} aria-hidden />
        <h1>{meta.name}</h1>
        <ProjectCollage />
      </div>
      <p>
        Software engineer, studying CS &amp; maths
        <br />
        at the University of Bath.
      </p>
      <div className={styles.links}>
        {CONNECT_LINKS.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
