"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";

import { heroCards, type HeroCard } from "@/data/heroCards";
import { glideTo } from "@/lib/glideTo";
import { usePlayWhileVisible } from "@/lib/usePlayWhileVisible";
import styles from "./ProjectCollage.module.css";

function open(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  glideTo(href);
}

function Card({ card }: { readonly card: HeroCard }) {
  const { name, href, still, clip, at, size, focus, deepen } = card;
  const style = {
    "--x": at[0],
    "--y": at[1],
    "--width": size[0],
    "--height": size[1],
  } as CSSProperties;
  return (
    <li className={styles.card} style={style}>
      <a href={href} onClick={(event) => open(event, href)}>
        {clip ? (
          <video src={clip} poster={still} muted loop playsInline preload="none" aria-hidden />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={still}
            alt=""
            className={deepen ? styles.deepen : undefined}
            style={{ objectPosition: focus }}
          />
        )}
        <span>{name}</span>
      </a>
    </li>
  );
}

/** Every project at once, as a still oval of overlapping cards. */
export function ProjectCollage() {
  const collageRef = useRef<HTMLUListElement>(null);
  usePlayWhileVisible(collageRef);

  return (
    <ul ref={collageRef} className={styles.collage} aria-label="Projects">
      {heroCards.map((card) => (
        <Card key={card.name} card={card} />
      ))}
    </ul>
  );
}
