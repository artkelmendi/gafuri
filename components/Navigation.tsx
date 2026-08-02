"use client";

import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { sitePath } from "@/lib/site";

const links = [
  ["Transformimet", "#transformimi"],
  ["Shërbimet", "#sherbimet"],
  ["Katalogu", "/katalogu/"],
  ["Projektet", "#projektet"],
  ["Kontakti", "#kontakti"],
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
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
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <a className="nav-brand" href="#fillimi" aria-label="GAFURI Auto Dekor — në fillim">
        <Image
          src={sitePath("/brand/gafuri-wordmark.svg")}
          alt="GAFURI"
          width={228}
          height={58}
          priority
        />
        <span>Auto Dekor</span>
      </a>

      <nav className="desktop-nav" aria-label="Navigimi kryesor">
        {links.map(([label, href]) => (
          <a key={href} href={sitePath(href)}>{label}</a>
        ))}
      </nav>

      <a className="nav-call" href="tel:+38349390008" aria-label="Telefono GAFURI Auto Dekor">
        <Phone aria-hidden="true" size={17} strokeWidth={1.8} />
        <span>+383 49 390 008</span>
      </a>

      <button
        ref={triggerRef}
        className="menu-trigger"
        type="button"
        aria-label={open ? "Mbyll menynë" : "Hap menynë"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div className="nav-progress" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menyja">
          <div className="mobile-menu-panel" ref={panelRef}>
            <button className="mobile-close" type="button" onClick={() => setOpen(false)} aria-label="Mbyll menynë">
              <X aria-hidden="true" />
            </button>
            <nav aria-label="Navigimi mobil">
              {links.map(([label, href], index) => (
                <a key={href} href={sitePath(href)} onClick={() => setOpen(false)}>
                  <span>0{index + 1}</span>{label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu-contact">
              <span>Pejë · Kosovë</span>
              <a href="tel:+38349390008">+383 49 390 008</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
