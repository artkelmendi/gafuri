import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { sitePath } from "@/lib/site";
import type { ProjectView } from "./ProjectCaseStudy";

export function TransformationShowcase({ projects }: { projects: ProjectView[] }) {
  return (
    <section
      className="transformation-showcase section"
      id="transformimi"
      aria-labelledby="transformation-title"
    >
      <div className="shell">
        <div className="transformation-heading">
          <div>
            <p className="eyebrow"><span>02</span> Transformime reale</p>
            <h2 id="transformation-title">Forma ndryshon.<br /><em>Karakteri mbetet.</em></h2>
          </div>
          <p>Tre projekte të dokumentuara nga GAFURI — nga baza te pamja finale.</p>
        </div>

        <div className="transformation-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} className="transformation-reveal" delay={index * 90}>
              <article className="transformation-tile">
                <a
                  className="transformation-media"
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Hap projektin zyrtar ${project.vehicle} në Instagram`}
                >
                  <Image
                    src={sitePath(project.image)}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    style={{ objectPosition: project.imagePosition ?? "50% 50%" }}
                    unoptimized
                  />
                  <span className="transformation-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="transformation-stripes" aria-hidden="true"><i /><i /><i /></span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <div className="transformation-copy">
                  <p>{project.vehicle}</p>
                  <h3>{project.conversionType}</h3>
                  <span>{project.summary}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
