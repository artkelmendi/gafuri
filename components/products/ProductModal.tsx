"use client";

import Image from "next/image";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { sitePath } from "@/lib/site";
import type { ProductView } from "./ProductShowcase";

export function ProductModal({ product, onClose }: { product: ProductView | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.classList.add("modal-open");
    const timer = window.setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      previousFocus.current?.focus();
    };
  }, [product, onClose]);

  if (!product || typeof document === "undefined") return null;
  const vehicle = [product.vehicleBrand, product.vehicleModel].filter(Boolean).join(" ");

  return createPortal(
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title" ref={dialogRef}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Mbyll detajet e produktit"><X aria-hidden="true" /></button>
        <div className="product-modal-media">
          <Image
            src={sitePath(product.image)}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 52vw"
            style={{
              objectPosition: product.imagePosition ?? "50% 50%",
              objectFit: product.imageFit ?? "cover",
            }}
            unoptimized
          />
          <span>{product.category}</span>
        </div>
        <div className="product-modal-copy">
          <p className="eyebrow">Produkt i dokumentuar</p>
          <h2 id="product-dialog-title">{product.name}</h2>
          {vehicle && <p className="modal-vehicle">{vehicle}</p>}
          <dl>
            {product.compatibleYears && <><dt>Vitet e publikuara</dt><dd>{product.compatibleYears}</dd></>}
            <dt>Çmimi</dt><dd>{typeof product.price === "number" ? `${product.price} ${product.currency ?? "EUR"}` : "Kontakto për çmim"}</dd>
          </dl>
          {product.description && <p>{product.description}</p>}
          <div className="modal-actions">
            <a className="button button-primary" href="tel:+38349390008"><Phone aria-hidden="true" /> Pyet për këtë produkt</a>
            {product.instagramUrl && <a className="button button-ghost" href={product.instagramUrl} target="_blank" rel="noreferrer">Postimi zyrtar <ArrowUpRight aria-hidden="true" /></a>}
          </div>
          <small>Disponueshmëria, çmimi dhe përshtatja finale konfirmohen direkt me GAFURI.</small>
        </div>
      </div>
    </div>,
    document.body,
  );
}
