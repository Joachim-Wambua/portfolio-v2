import ProjectCatalogue from "@/components/projects/ProjectCatalogue";
import { projects } from "@/data/projects";
export const metadata = { title: "Projects | Joachim Mwengi" };
export default function Projects() {
  return (
    <main className="sub">
      <span className="tag">Joachim Mwengi / Project index</span>
      <h1>
        Projects<em>.</em>
      </h1>
      <ProjectCatalogue items={projects} />
    </main>
  );
}
