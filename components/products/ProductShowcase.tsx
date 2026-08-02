"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import gsap from "gsap";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sitePath } from "@/lib/site";
import { ProductModal } from "./ProductModal";

export type ProductView = {
  id: string;
  name: string;
  category: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  compatibleYears?: string;
  price?: number;
  currency?: "EUR";
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  description?: string;
  availability?: string;
  instagramUrl?: string;
  featured?: boolean;
};

export function ProductShowcase({ products }: { products: ProductView[] }) {
  const categories = useMemo(() => ["Të gjitha", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const [category, setCategory] = useState("Të gjitha");
  const filtered = useMemo(() => category === "Të gjitha" ? products : products.filter((product) => product.category === category), [category, products]);
  const [activeId, setActiveId] = useState(products[0]?.id ?? "");
  const [modalProduct, setModalProduct] = useState<ProductView | null>(null);
  const closeModal = useCallback(() => setModalProduct(null), []);
  const trackRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const activeProduct = filtered.find((product) => product.id === activeId) ?? filtered[0];

  useEffect(() => {
    if (!mediaRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(mediaRef.current, { clipPath: "inset(0 0 100% 0)", y: 16 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.72, ease: "power3.out" });
  }, [activeProduct?.id]);

  if (!activeProduct) return null;
  const vehicle = [activeProduct.vehicleBrand, activeProduct.vehicleModel].filter(Boolean).join(" ");
  const selectCategory = (next: string) => {
    setCategory(next);
    const first = next === "Të gjitha" ? products[0] : products.find((product) => product.category === next);
    if (first) setActiveId(first.id);
  };
  const moveTrack = (direction: number) => trackRef.current?.scrollBy({ left: direction * Math.min(trackRef.current.clientWidth * 0.82, 420), behavior: "smooth" });

  return (
    <section className="products-section section" id="produktet" aria-labelledby="products-title">
      <div className="shell">
        <div className="section-heading product-heading">
          <div><p className="eyebrow"><span>05</span> Katalog produktesh</p><h2 id="products-title">Pjesë që ndryshojnë<br /><em>qëndrimin.</em></h2></div>
          <p>Çdo produkt këtu vjen nga një postim zyrtar GAFURI. Kur çmimi nuk është publikuar, nuk e hamendësojmë.</p>
        </div>
        <div className="product-filters" role="group" aria-label="Filtro produktet sipas kategorisë">
          {categories.map((item) => (
            <button key={item} type="button" className={item === category ? "is-active" : ""} aria-pressed={item === category} onClick={() => selectCategory(item)}>{item}</button>
          ))}
        </div>

        <div className="product-campaign" aria-live="polite">
          <div className="product-campaign-media" key={activeProduct.id} ref={mediaRef}>
            <Image
              src={sitePath(activeProduct.image)}
              alt={activeProduct.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 58vw"
              style={{
                objectPosition: activeProduct.imagePosition ?? "50% 50%",
                objectFit: activeProduct.imageFit ?? "cover",
              }}
              unoptimized
            />
            <span className="campaign-index">{String(filtered.indexOf(activeProduct) + 1).padStart(2, "0")}</span>
            <span className="campaign-category">{activeProduct.category}</span>
          </div>
          <div className="product-campaign-copy">
            <p className="campaign-kicker">{vehicle || activeProduct.category}</p>
            <h3>{activeProduct.name}</h3>
            <div className="campaign-specs">
              {activeProduct.compatibleYears && <span><small>Vitet</small>{activeProduct.compatibleYears}</span>}
              <span><small>Çmimi</small>{typeof activeProduct.price === "number" ? `${activeProduct.price} ${activeProduct.currency ?? "EUR"}` : "Kontakto për çmim"}</span>
            </div>
            {activeProduct.description && <p>{activeProduct.description}</p>}
            <div className="campaign-actions">
              <button className="button button-primary" type="button" onClick={() => setModalProduct(activeProduct)}>Pyet për këtë produkt <ArrowUpRight aria-hidden="true" /></button>
              <a className="icon-link" href="tel:+38349390008" aria-label={`Pyet me telefon për ${activeProduct.name}`}><Phone aria-hidden="true" /></a>
            </div>
          </div>
        </div>

        <div className="product-rail-wrap">
          <div className="product-rail" ref={trackRef}>
            {filtered.map((product, index) => (
              <article className={`product-card${product.id === activeProduct.id ? " is-active" : ""}`} key={product.id}>
                <button className="product-card-media" type="button" onClick={() => setActiveId(product.id)} aria-label={`${String(index + 1).padStart(2, "0")} — Shfaq ${product.name} në prezantimin kryesor`} aria-pressed={product.id === activeProduct.id}>
                  <Image
                    src={sitePath(product.image)}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 76vw, 320px"
                    style={{
                      objectPosition: product.imagePosition ?? "50% 50%",
                      objectFit: product.imageFit ?? "cover",
                    }}
                    unoptimized
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </button>
                <div><span>{product.category}</span><h4>{product.name}</h4><button type="button" onClick={() => setModalProduct(product)} aria-label={`Shiko detajet për ${product.name}`}>Detajet <ArrowUpRight aria-hidden="true" /></button></div>
              </article>
            ))}
          </div>
          <div className="rail-controls" aria-label="Kontrollet e listës së produkteve">
            <button type="button" onClick={() => moveTrack(-1)} aria-label="Produktet e mëparshme"><ArrowLeft aria-hidden="true" /></button>
            <button type="button" onClick={() => moveTrack(1)} aria-label="Produktet e ardhshme"><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
        <div className="catalog-entry">
          <div><span>Katalogu i plotë</span><p>Kërko sipas kategorisë, markës ose modelit në faqen e dedikuar të produkteve.</p></div>
          <a className="button button-primary" href={sitePath("/katalogu/")}>Hap katalogun <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <ProductModal product={modalProduct} onClose={closeModal} />
    </section>
  );
}
