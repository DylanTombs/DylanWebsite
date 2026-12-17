import Image from "next/image";

import { NEWSLETTER_POSTS, substackUrl, type NewsletterPost } from "@/data/newsletter";
import styles from "./NewsletterWall.module.css";

const COLUMNS = 9;
/** How far each row is shifted sideways, in tiles. Matches the CSS. */
const ROW_SHIFTS = [-0.25, 0.25] as const;
/** Below 1, so issues stack into the middle before spreading to the faded edges. */
const ROW_WEIGHT = 0.6;

interface Slot {
  readonly row: number;
  readonly column: number;
}

const middleRow = (ROW_SHIFTS.length - 1) / 2;
const middleColumn = (COLUMNS - 1) / 2;

const distanceFromCentre = ({ row, column }: Slot): number =>
  Math.hypot(column - middleColumn + ROW_SHIFTS[row], (row - middleRow) * ROW_WEIGHT);

const slotKey = ({ row, column }: Slot): string => `${row}-${column}`;

/** Slots in the order they fill up: the middle first, then outwards. */
const fillOrder: readonly Slot[] = ROW_SHIFTS.flatMap((_, row) =>
  Array.from({ length: COLUMNS }, (_, column) => ({ row, column })),
).sort((a, b) => distanceFromCentre(a) - distanceFromCentre(b));

function IssueTile({ post }: { readonly post: NewsletterPost }) {
  return (
    <a
      className={styles.issue}
      href={substackUrl(post.slug)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.cover}>
        <Image src={post.cover} alt="" fill sizes="260px" />
      </span>
      <span className={styles.title}>{post.title}</span>
    </a>
  );
}

/**
 * A wall of issues, newest in the middle. Posts come from newsletter.json, so
 * `npm run share` fills the next empty tile. Once full, the oldest drop off.
 */
export function NewsletterWall() {
  const newestFirst = [...NEWSLETTER_POSTS].reverse();
  const postBySlot = new Map(fillOrder.map((slot, i) => [slotKey(slot), newestFirst[i]]));

  return (
    <div className={styles.wall}>
      {ROW_SHIFTS.map((shift, row) => (
        <div key={shift} className={styles.row}>
          {Array.from({ length: COLUMNS }, (_, column) => {
            const key = slotKey({ row, column });
            const post = postBySlot.get(key);
            return post ? (
              <IssueTile key={key} post={post} />
            ) : (
              <div key={key} className={styles.empty} aria-hidden="true" />
            );
          })}
        </div>
      ))}
    </div>
  );
}
