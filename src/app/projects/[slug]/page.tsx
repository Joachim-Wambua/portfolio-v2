import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, thirds } from "@/data/projects";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { Shirt } from "@/app/Demos";
import styles from "@/components/projects/projects.module.css";

type Props = { params: Promise<{ slug: string }> };
// The possession case study has a dedicated route with its own layout.
export function generateStaticParams() {
  return projects
    .filter((item) => item.slug !== "possession")
    .map(({ slug }) => ({ slug }));
}
async function resolveProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const item = await resolveProject(params);
  return { title: item.title + " | Joachim Mwengi", description: item.summary };
}
function EventBreakdown() {
  const total = thirds.reduce((sum, t) => sum + t.value, 0);
  return (
    <div className="demo">
      <span className="tag">Argentina · Events by pitch third</span>
      {thirds.map(({ name, value }) => {
        const share = ((100 * value) / total).toFixed(1) + "%";
        return (
          <div key={name}>
            <p>
              {name} · {value.toLocaleString("en-US")} ({share})
            </p>
            <div className="meter">
              <div style={{ width: share }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default async function ProjectPage({ params }: Props) {
  const item = await resolveProject(params);
  return (
    <main className={`sub ${styles.detail}`}>
      <Link className="tag" href="/projects">
        ← Projects / {item.status}
      </Link>
      <h1>{item.title}</h1>
      <article>
        <div>
          <div className={styles.eyebrow}>{item.categories.join(" · ")}</div>
          <p>{item.summary}</p>
          <div className={styles.tags}>{item.tags.join(" / ")}</div>
          {item.link && (
            <a className="textlink" href={item.link.href}>
              {item.link.label} ↗
            </a>
          )}
        </div>
        {item.cover === "shirt" ? (
          <Shirt />
        ) : item.cover === "thirds" ? (
          <EventBreakdown />
        ) : (
          <ProjectCover kind={item.cover} />
        )}
      </article>
      {item.notes?.map((note) => (
        <div key={note.heading}>
          <h2>{note.heading}</h2>
          <p>{note.text}</p>
        </div>
      ))}
      <Link className="textlink" href="/projects">
        All projects →
      </Link>
    </main>
  );
}
