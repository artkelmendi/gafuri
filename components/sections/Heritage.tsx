"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { sitePath } from "@/lib/site";

export function Heritage() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".heritage-crest", { clipPath: "inset(100% 0 0 0)", y: 40 }, { clipPath: "inset(0% 0 0 0)", y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 68%", once: true } });
        gsap.fromTo(".heritage-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, transformOrigin: "left", scrollTrigger: { trigger: ref.current, start: "top 62%", once: true } });
      });
      return () => media.revert();
    }, ref);
    return () => context.revert();
  }, []);

  return (
    <section className="heritage section" ref={ref} aria-labelledby="heritage-title">
      <div className="heritage-line" aria-hidden="true" />
      <div className="shell heritage-grid">
        <div className="heritage-crest"><Image src={sitePath("/brand/gafuri-crest.svg")} alt="Stema GAFURI Auto Dekor — since 1991" width={467} height={555} /></div>
        <div className="heritage-copy">
          <p className="eyebrow"><span>08</span> Trashëgimia</p>
          <h2 id="heritage-title">Një traditë që<br />nis më <em>1991.</em></h2>
          <p>Shenja “since 1991” është pjesë e identitetit të furnizuar nga GAFURI dhe përputhet me një profil editorial për historinë e biznesit. Kjo përvojë lexohet sot te fokusi në transformim dhe detaj.</p>
          <a className="text-link" href="https://telegrafi.com/libraria-dukagjini-18-dhjetor-promovon-librin-suksesi-ne-shitje/" target="_blank" rel="noreferrer">Burimi editorial <ExternalLink aria-hidden="true" /></a>
        </div>
        <div className="heritage-year" aria-hidden="true"><span>19</span><span>91</span></div>
      </div>
    </section>
  );
}
