import Image from "next/image";
import { ArrowUp } from "lucide-react";

import { sitePath } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <a className="footer-logo" href="#fillimi" aria-label="GAFURI — kthehu në fillim"><Image src={sitePath("/brand/gafuri-logo-light.svg")} alt="GAFURI Auto Dekor since 1991" width={1169} height={816} /></a>
        <div className="footer-nav"><a href="#transformimi">Transformimi</a><a href="#sherbimet">Shërbimet</a><a href={sitePath("/katalogu/")}>Katalogu</a><a href="#projektet">Projektet</a></div>
        <div className="footer-contact"><span>Pejë · Kosovë</span><a href="tel:+38349390008">+383 49 390 008</a><a href="https://www.instagram.com/autodekorgafuri/" target="_blank" rel="noreferrer">@autodekorgafuri</a></div>
        <a className="back-to-top" href="#fillimi" aria-label="Kthehu në fillim"><ArrowUp aria-hidden="true" /></a>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} GAFURI Auto Dekor</span><span>Media reale + vizuale konceptuale të deklaruara</span></div>
    </footer>
  );
}
