import { Reveal } from "@/components/motion/Reveal";
import { ProjectCaseStudy, type ProjectView } from "./ProjectCaseStudy";

export function SelectedProjects({ projects }: { projects: ProjectView[] }) {
  return (
    <section className="selected-projects section" id="projektet" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading">
          <div><p className="eyebrow"><span>06</span> Transformime të zgjedhura</p><h2 id="projects-title">Projekte reale.<br /><em>Transformime të dokumentuara.</em></h2></div>
          <p>Çdo rast lidhet drejtpërdrejt me postimin e vet në profilin zyrtar.</p>
        </div>
        <div className="projects-grid">
          {projects.slice(0, 4).map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 90}><ProjectCaseStudy project={project} index={index} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
