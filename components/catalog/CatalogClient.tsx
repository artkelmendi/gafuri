"use client";

import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Phone, Search, X } from "lucide-react";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ProductModal } from "@/components/products/ProductModal";
import type { ProductView } from "@/components/products/ProductShowcase";
import { sitePath } from "@/lib/site";

import styles from "./catalog.module.css";

const PAGE_SIZE = 24;
const PHONE_HREF = "tel:+38349390008";

export type CatalogItem = ProductView & {
  categoryIds: string[];
  tags: string[];
};

export type CatalogCategory = {
  id: string;
  label: string;
};

function normalizeSearchValue(value: string) {
  return value
    .toLocaleLowerCase("sq")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function productCountLabel(count: number) {
  return count === 1 ? "1 produkt" : `${count} produkte`;
}

export function CatalogClient({
  products,
  categories,
}: {
  products: CatalogItem[];
  categories: CatalogCategory[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [modalProduct, setModalProduct] = useState<ProductView | null>(null);
  const [catalogEntered, setCatalogEntered] = useState(false);
  const catalogLayoutRef = useRef<HTMLDivElement>(null);

  const brands = useMemo(
    () =>
      Array.from(
        new Set(
          products
            .map((product) => product.vehicleBrand)
            .filter((value): value is string => Boolean(value)),
        ),
      ).sort((a, b) => a.localeCompare(b, "sq")),
    [products],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("all", products.length);
    for (const item of products) {
      for (const categoryId of item.categoryIds) {
        counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1);
      }
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeSearchValue(query);

    return products.filter((product) => {
      const matchesCategory =
        category === "all" || product.categoryIds.includes(category);
      const matchesBrand = brand === "all" || product.vehicleBrand === brand;
      const searchText = normalizeSearchValue(
        [
          product.name,
          product.category,
          product.vehicleBrand,
          product.vehicleModel,
          product.compatibleYears,
          ...product.tags,
        ]
          .filter(Boolean)
          .join(" "),
      );
      const matchesQuery = !normalizedQuery || searchText.includes(normalizedQuery);

      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [brand, category, products, query]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasActiveFilters = Boolean(query) || category !== "all" || brand !== "all";
  const resultTransitionKey = `${normalizeSearchValue(query)}:${category}:${brand}`;
  const closeModal = useCallback(() => setModalProduct(null), []);

  useEffect(() => {
    const catalogLayout = catalogLayoutRef.current;
    if (!catalogLayout) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setCatalogEntered(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8%", threshold: 0.01 },
    );

    observer.observe(catalogLayout);
    return () => observer.disconnect();
  }, []);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setBrand("all");
    setVisibleCount(PAGE_SIZE);
  };

  const selectCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className={styles.page} id="fillimi">
      <a className="skip-link" href="#katalogu">
        Kalo te katalogu
      </a>

      <header className={styles.header}>
        <a className={styles.brand} href={sitePath("/")} aria-label="GAFURI Auto Dekor — faqja kryesore">
          <Image
            src={sitePath("/brand/gafuri-wordmark.svg")}
            alt="GAFURI"
            width={1169}
            height={128}
            priority
          />
          <span>Auto Dekor</span>
        </a>

        <nav className={styles.navigation} aria-label="Navigimi i katalogut">
          <a href={sitePath("/#transformimi")}>Transformimet</a>
          <a href={sitePath("/#sherbimet")}>Shërbimet</a>
          <a href={sitePath("/#kontakti")}>Kontakti</a>
        </nav>

        <div className={styles.headerActions}>
          <a className={styles.backLink} href={sitePath("/")}>
            <ArrowLeft aria-hidden="true" />
            <span>Faqja kryesore</span>
          </a>
          <a className={styles.phoneLink} href={PHONE_HREF} aria-label="Telefono GAFURI Auto Dekor">
            <Phone aria-hidden="true" />
            <span>+383 49 390 008</span>
          </a>
        </div>
      </header>

      <main id="katalogu">
        <section className={styles.hero} aria-labelledby="catalog-title">
          <div className={styles.heroGrid} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.shell}>
            <p className={styles.eyebrow}>
              <span>01</span> Katalog produktesh
            </p>
            <div className={styles.heroCopy}>
              <h1 id="catalog-title">
                Pjesë të dokumentuara.
                <em> Zgjedhje e saktë.</em>
              </h1>
              <p>
                Produktet në këtë katalog mbështeten në postimet zyrtare të GAFURI Auto Dekor.
                Çmimi, disponueshmëria dhe përshtatja finale konfirmohen drejtpërdrejt.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.catalogSection} aria-label="Produktet e katalogut">
          <div className={styles.shell}>
            <div
              ref={catalogLayoutRef}
              className={`${styles.catalogLayout} ${catalogEntered ? styles.catalogEntered : ""}`}
            >
              <aside className={styles.filters} aria-label="Filtrat e katalogut">
                <div className={styles.filterHeading}>
                  <div>
                    <span>Filtro</span>
                    <strong>Gjej pjesën</strong>
                  </div>
                  {hasActiveFilters && (
                    <button type="button" onClick={clearFilters}>
                      Pastro
                      <X aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className={styles.searchField}>
                  <label htmlFor="catalog-search">Kërko produkt, model ose vit</label>
                  <div>
                    <Search aria-hidden="true" />
                    <input
                      id="catalog-search"
                      type="search"
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      placeholder="p.sh. Audi, Golf 8, grilë"
                      autoComplete="off"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery("");
                          setVisibleCount(PAGE_SIZE);
                        }}
                        aria-label="Pastro kërkimin"
                      >
                        <X aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <fieldset className={styles.categoryFilter}>
                  <legend>Kategoria</legend>
                  <div>
                    {categories.map((item) => {
                      const count = categoryCounts.get(item.id) ?? 0;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={category === item.id}
                          className={category === item.id ? styles.activeFilter : undefined}
                          onClick={() => selectCategory(item.id)}
                        >
                          <span>{item.label}</span>
                          <small>{count}</small>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {brands.length > 0 && (
                  <div className={styles.brandFilter}>
                    <label htmlFor="catalog-brand">Marka e veturës</label>
                    <select
                      id="catalog-brand"
                      value={brand}
                      onChange={(event) => {
                        setBrand(event.target.value);
                        setVisibleCount(PAGE_SIZE);
                      }}
                    >
                      <option value="all">Të gjitha markat</option>
                      {brands.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <p className={styles.filterNote}>
                  Pajtueshmëria kontrollohet sipas konfigurimit konkret të veturës para porosisë.
                </p>
              </aside>

              <div className={styles.results}>
                <div className={styles.resultsHeader}>
                  <p aria-live="polite" aria-atomic="true">
                    <strong>{productCountLabel(filteredProducts.length)}</strong>
                    {hasActiveFilters ? " për filtrat e zgjedhur" : " të dokumentuara"}
                  </p>
                  <span>
                    Shfaqen {displayedProducts.length} nga {filteredProducts.length}
                  </span>
                </div>

                <div className={styles.resultsTransition} key={resultTransitionKey}>
                  {displayedProducts.length > 0 ? (
                    <div className={styles.productGrid}>
                      {displayedProducts.map((product, index) => (
                        <article
                          className={styles.productCard}
                          key={product.id}
                          style={
                            {
                              "--catalog-card-index": Math.min(index, 7),
                            } as CSSProperties
                          }
                        >
                        <button
                          className={styles.productMedia}
                          type="button"
                          onClick={() => setModalProduct(product)}
                          aria-label={`${String(index + 1).padStart(2, "0")} — Shiko detajet për ${product.name}`}
                        >
                          <Image
                            src={sitePath(product.image)}
                            alt={product.imageAlt}
                            fill
                            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1439px) 33vw, 25vw"
                            priority={index < 2}
                            style={{
                              objectPosition: product.imagePosition ?? "50% 50%",
                              objectFit: product.imageFit ?? "cover",
                            }}
                            unoptimized
                          />
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </button>
                        <div className={styles.productBody}>
                          <div className={styles.productMeta}>
                            <span>{product.category}</span>
                            <span>{product.vehicleBrand}</span>
                          </div>
                          <h2>{product.name}</h2>
                          <dl>
                            <div>
                              <dt>Modeli</dt>
                              <dd>{product.vehicleModel || "Kontakto për konfirmim"}</dd>
                            </div>
                            <div>
                              <dt>Vitet</dt>
                              <dd>{product.compatibleYears ?? "Nuk janë publikuar"}</dd>
                            </div>
                            <div>
                              <dt>Çmimi</dt>
                              <dd>
                                {typeof product.price === "number"
                                  ? `${product.price} ${product.currency ?? "EUR"}`
                                  : "Kontakto për çmim"}
                              </dd>
                            </div>
                          </dl>
                          <div className={styles.productActions}>
                            <a
                              href={PHONE_HREF}
                              aria-label={`Pyet me telefon për ${product.name}`}
                            >
                              Pyet për këtë produkt
                              <Phone aria-hidden="true" />
                            </a>
                            <button type="button" onClick={() => setModalProduct(product)}>
                              Detajet
                              <ArrowUpRight aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className={styles.emptyState} role="status">
                      <span>0</span>
                      <h2>Nuk u gjet asnjë produkt.</h2>
                      <p>Provo një term tjetër ose pastro filtrat e zgjedhur.</p>
                      <button type="button" onClick={clearFilters}>
                        Pastro filtrat
                      </button>
                    </div>
                  )}
                </div>

                {displayedProducts.length < filteredProducts.length && (
                  <div className={styles.loadMore}>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    >
                      Shfaq më shumë
                      <span>
                        {displayedProducts.length}/{filteredProducts.length}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contactCta} aria-labelledby="catalog-contact-title">
          <div className={styles.shell}>
            <p className={styles.eyebrow}>
              <span>02</span> Përshtatja finale
            </p>
            <div>
              <h2 id="catalog-contact-title">Nuk e gjen pjesën që kërkon?</h2>
              <p>Dërgo modelin dhe vitin e veturës. GAFURI konfirmon opsionet që janë të dokumentuara për konfigurimin tënd.</p>
              <a href={PHONE_HREF}>
                <Phone aria-hidden="true" />
                Telefono +383 49 390 008
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <a href={sitePath("/")} aria-label="GAFURI Auto Dekor — faqja kryesore">
            <Image
              src={sitePath("/brand/gafuri-wordmark.svg")}
              alt="GAFURI"
              width={1169}
              height={128}
            />
          </a>
          <div>
            <span>Pejë · Kosovë</span>
            <a href={PHONE_HREF}>+383 49 390 008</a>
            <a href="https://www.instagram.com/autodekorgafuri/" target="_blank" rel="noreferrer">
              @autodekorgafuri
            </a>
          </div>
          <p>© {new Date().getFullYear()} GAFURI Auto Dekor</p>
        </div>
      </footer>

      <ProductModal product={modalProduct} onClose={closeModal} />
    </div>
  );
}
