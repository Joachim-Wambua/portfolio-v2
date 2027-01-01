import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectCover } from "./ProjectCover";
import styles from "./projects.module.css";
export function ProjectCard({ item }: { item: Project }) {
  return (
    <Link href={`/projects/${item.slug}`} className={styles.card}>
      <ProjectCover kind={item.cover} />
      <div className={styles.copy}>
        <div className={styles.eyebrow}>
          {item.categories[0]} · {item.status}
        </div>
        <h2>
          {item.title}
          <span aria-hidden="true">→</span>
        </h2>
        <p>{item.summary}</p>
        <div className={styles.tags}>{item.tags.join("  /  ")}</div>
      </div>
    </Link>
  );
}
export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <ProjectCard key={item.slug} item={item} />
      ))}
    </div>
  );
}
