import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { sitePath } from "@/lib/site";

const services = [
  { code: "01", title: "Konvertime", copy: "Rimodelime të dokumentuara për eksterierin e automjetit.", image: "/images/projects/eclass-after-desktop.avif", alt: "Mercedes-Benz E-Class i transformuar, i fotografuar nga përpara në GAFURI Auto Dekor", imagePosition: "50% 54%", className: "service-wide service-conversion" },
  { code: "02", title: "Grilla", copy: "Grilla sipas modelit dhe viteve të publikuara.", image: "/images/projects/rs4-grille.webp", alt: "Grillë RS4 pranë automjetit në punishten GAFURI", imagePosition: "50% 63%" },
  { code: "03", title: "Diffuser & front lip", copy: "Elemente të pjesës së pasme dhe të përparme.", image: "/images/projects/sq7-diffuser-lip.webp", alt: "Diffuser dhe front lip për Audi SQ7", imagePosition: "50% 60%" },
  { code: "04", title: "Timona & carbon", copy: "Detaje interieri me karakter të prerë vizual.", image: "/images/projects/gclass-carbon-wheel.webp", alt: "Timon carbon për G-Class 2025", imagePosition: "50% 58%" },
  { code: "05", title: "Ndriçim", copy: "Zgjidhje ndriçimi të publikuara sipas modelit.", image: "/images/projects/golf8-iq-light.webp", alt: "Drita I.Q. Light Matrix për Golf 8", imagePosition: "50% 63%" },
  { code: "06", title: "Instalim profesional", copy: "Komponentët bashkohen me automjetin si një transformim i plotë.", image: "/images/projects/eclass-before-desktop.avif", alt: "Mercedes-Benz E-Class dhe komponenti i përparmë para instalimit në GAFURI", imagePosition: "50% 60%" },
] as const;

export function Services() {
  return (
    <section className="services section" id="sherbimet" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading">
          <div><p className="eyebrow"><span>03</span> Fushat e punës</p><h2 id="services-title">Detaji nuk është<br /><em>dekor.</em></h2></div>
          <p>Është pjesë e një sistemi vizual që nis me modelin e veturës dhe përfundon me montimin.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} className={`service-panel ${"className" in service ? service.className : ""}`} delay={(index % 3) * 70}>
              <article>
                <Image
                  src={sitePath(service.image)}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  style={{ objectPosition: service.imagePosition }}
                  unoptimized
                />
                <div className="service-shade" />
                <span className="service-code">{service.code}</span>
                <div><h3>{service.title}</h3><p>{service.copy}</p></div>
                <ArrowUpRight aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
