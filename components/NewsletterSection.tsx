import { SUBSTACK_URL } from "@/data/newsletter";
import { NewsletterWall } from "./NewsletterWall";
import styles from "./NewsletterSection.module.css";

export function NewsletterSection() {
  return (
    <section id="newsletter" className={styles.section}>
      <NewsletterWall />
      <div className={styles.signUp}>
        <div className={styles.join}>
          <h2 className={styles.heading}>
            <span>Join the</span> <span>newsletter.</span>
          </h2>
          <div className={styles.actions}>
            <a href={`${SUBSTACK_URL}/archive`} target="_blank" rel="noopener noreferrer">
              Past issues
            </a>
            <a
              className={styles.subscribe}
              href={`${SUBSTACK_URL}/subscribe`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe
            </a>
          </div>
        </div>
        <p className={styles.pitch}>
          What happened in AI and tech this week, what it means, and something to try yourself. Each
          issue takes about four minutes to read.
        </p>
      </div>
    </section>
  );
}
