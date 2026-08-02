import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { sitePath } from "@/lib/site";

export type ProjectView = {
  id: string;
  vehicle: string;
  year?: string;
  conversionType: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  components?: readonly string[];
  instagramUrl: string;
};

export function ProjectCaseStudy({ project, index }: { project: ProjectView; index: number }) {
  return (
    <article className="project-card">
      <a className="project-media" href={project.instagramUrl} target="_blank" rel="noreferrer" aria-label={`${String(index + 1).padStart(2, "0")} — Hap postimin zyrtar për projektin ${project.vehicle} në Instagram`}>
        <Image
          src={sitePath(project.image)}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          style={{ objectPosition: project.imagePosition ?? "50% 50%" }}
          unoptimized
        />
        <span>{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight aria-hidden="true" />
      </a>
      <div className="project-copy">
        <p>{project.year ? `${project.vehicle} · ${project.year}` : project.vehicle}</p>
        <h3>{project.conversionType}</h3>
        <span>{project.summary}</span>
        {project.components?.length ? <ul>{project.components.map((item) => <li key={item}>{item}</li>)}</ul> : null}
      </div>
    </article>
  );
}
