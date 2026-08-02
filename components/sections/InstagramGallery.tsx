import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { sitePath } from "@/lib/site";
import type { ProjectView } from "./ProjectCaseStudy";

export function InstagramGallery({ projects }: { projects: ProjectView[] }) {
  return (
    <section className="instagram-section section" aria-labelledby="instagram-title">
      <div className="shell">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow"><span>09</span> Nga profili zyrtar</p><h2 id="instagram-title">Punishtja.<br /><em>Projektet. Detajet.</em></h2></div>
          <a className="button button-ghost" href="https://www.instagram.com/autodekorgafuri/" target="_blank" rel="noreferrer">Shiko më shumë në Instagram <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="instagram-grid">
          {projects.slice(0, 6).map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 60}>
              <a href={project.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Hap postimin zyrtar për projektin ${project.vehicle} në Instagram`}>
                <Image src={sitePath(project.image)} alt={project.imageAlt} fill sizes="(max-width: 767px) 50vw, 33vw" unoptimized />
                <span>{project.vehicle}</span><ArrowUpRight aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
