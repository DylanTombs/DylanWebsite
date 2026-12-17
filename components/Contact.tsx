import Image from "next/image";

import { meta } from "@/data/cv";
import { NEWSLETTER_AUTHOR, SUBSTACK_URL } from "@/data/newsletter";
import styles from "./Contact.module.css";

/** A quiet sign-off, like the end of a newsletter issue. */
export function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.inner}>
        <Image
          className={styles.avatar}
          src={NEWSLETTER_AUTHOR.avatar}
          alt={NEWSLETTER_AUTHOR.name}
          width={64}
          height={64}
        />
        <h2>Let’s build something.</h2>
        <p>
          I’m open to new roles and interesting problems, so say hello. Or subscribe and I’ll write
          to you every week.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${meta.email}`}>
            Email me
          </a>
          <a href={`${SUBSTACK_URL}/subscribe`} target="_blank" rel="noopener noreferrer">
            Subscribe
          </a>
        </div>
      </div>
    </section>
  );
}
