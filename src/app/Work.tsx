import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";
import { Reveal } from "./Studio";
export function Work() {
  return (
    <Reveal>
      <ProjectGrid items={projects.filter((item) => item.featured)} />
    </Reveal>
  );
}
