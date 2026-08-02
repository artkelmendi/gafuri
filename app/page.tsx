import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { IntroSequence } from "@/components/brand/IntroSequence";
import { ProductShowcase, type ProductView } from "@/components/products/ProductShowcase";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { ContactSection, type ContactView } from "@/components/sections/ContactSection";
import { Heritage } from "@/components/sections/Heritage";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import type { ProjectView } from "@/components/sections/ProjectCaseStudy";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { Services } from "@/components/sections/Services";
import { TransformationShowcase } from "@/components/sections/TransformationShowcase";
import { business } from "@/data/business";
import { products } from "@/data/products";
import { projects, type TransformationProject } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const productViews: ProductView[] = products.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.categoryLabel,
  vehicleBrand: product.vehicleBrand,
  vehicleModel: product.vehicleModel,
  compatibleYears: product.compatibleYears,
  price: product.price,
  currency: product.currency,
  image: product.image,
  imagePosition: product.imagePosition,
  imageFit: product.imageFit,
  imageAlt: `Fotografi e ${product.name} nga postimi zyrtar i GAFURI Auto Dekor`,
  description: product.description,
  instagramUrl: product.instagramUrl,
  featured: product.featured,
}));

const projectOrder = [
  "audi-sq8-rsq8-body-kit",
  "audi-a7-rs7-style",
  "mercedes-eclass-2016-amg63-2022-style",
  "bmw-7-g11-g12",
  "gclass-2014-2024-brabus-style",
] as const;

const transformationOrder = [
  "gclass-2014-2024-brabus-style",
  "mercedes-eclass-2016-amg63-2022-style",
  "audi-a7-rs7-style",
] as const;

const projectsById = new Map(
  (projects as readonly TransformationProject[]).map((project) => [project.id, project]),
);

const toProjectView = (project: TransformationProject): ProjectView => ({
  id: project.id,
  vehicle: project.title,
  year: project.vehicleYear,
  conversionType: project.conversionType,
  summary: project.description,
  image: project.image,
  imageAlt: project.imageAlt,
  imagePosition: project.imagePosition,
  components: project.components,
  instagramUrl: project.instagramUrl,
});

const projectViews: ProjectView[] = projectOrder.flatMap((id) => {
  const project = projectsById.get(id);
  if (!project) return [];
  return [toProjectView(project)];
});

const transformationViews: ProjectView[] = transformationOrder.flatMap((id) => {
  const project = projectsById.get(id);
  return project ? [toProjectView(project)] : [];
});

const contactView: ContactView = {
  phoneDisplay: business.contact.phoneDisplay,
  phoneHref: business.contact.phoneHref,
  instagramUrl: business.contact.instagramUrl,
  locations: business.locations.map((location) => ({
    label: location.address.replace(/^Rruga\s+/, ""),
    address: `${location.address} · ${location.landmark}`,
    hours: location.hours,
    days: location.days,
  })),
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": `${absoluteUrl("/")}#business`,
  name: business.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/brand/gafuri-logo-light.svg"),
  image: absoluteUrl("/images/projects/sq8-rsq8.webp"),
  description:
    "GAFURI Auto Dekor në Pejë — konvertime vizuale, pjesë eksterieri, timona, ndriçim dhe montim për transformimin e pamjes së veturës.",
  telephone: business.contact.phoneDisplay,
  openingHours: "Mo-Sa 08:00-18:00",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pejë",
    addressCountry: "Kosovë",
  },
  areaServed: {
    "@type": "Country",
    name: "Kosovë",
  },
  sameAs: [business.contact.instagramUrl],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#permbajtja">Kalo te përmbajtja</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <IntroSequence />
      <Navigation />
      <main id="permbajtja">
        <Hero />
        <BrandStatement />
        <TransformationShowcase projects={transformationViews} />
        <Services />
        <BeforeAfterSection />
        <ProductShowcase products={productViews} />
        <SelectedProjects projects={projectViews} />
        <Process />
        <Heritage />
        <ContactSection contact={contactView} />
      </main>
      <Footer />
    </>
  );
}
