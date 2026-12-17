import { workItems } from "@/data/work";
import { PhotoWindow } from "./PhotoWindow";
import { TabbedShowcase } from "./TabbedShowcase";
import { WhaleWave } from "./WhaleWave";
import styles from "./WorkExperience.module.css";

const items = workItems.map(({ images, ...item }) => ({
  ...item,
  media: images && <PhotoWindow name={item.name} images={images} />,
}));

export function WorkExperience() {
  return (
    <section id="work-experience" className={styles.section}>
      <TabbedShowcase items={items} />
      <WhaleWave />
    </section>
  );
}
