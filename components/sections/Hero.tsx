"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

import { sitePath } from "@/lib/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        let introSeen = false;
        try {
          introSeen = sessionStorage.getItem("gafuri-intro-seen") === "1";
        } catch {
          introSeen = false;
        }
        gsap.to(".hero-media img", {
          yPercent: 8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
        });
        const entranceDelay = introSeen ? 0.12 : 2.15;
        gsap.fromTo(
          ".hero-brand-lockup",
          { autoAlpha: 0, y: 16, clipPath: "inset(0 100% 0 0)" },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.72,
            delay: Math.max(0.06, entranceDelay - 0.18),
            ease: "power3.out",
          },
        );
        gsap.fromTo(
          ".hero-copy > :not(.hero-brand-lockup)",
          { y: 30 },
          { y: 0, duration: 0.8, stagger: 0.08, delay: entranceDelay, ease: "power3.out" },
        );
      });
      return () => media.revert();
    }, sectionRef);
    return () => context.revert();
  }, []);

  return (
    <section className="hero" id="fillimi" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero-media">
        <picture>
          <source media="(max-width: 47.99rem)" type="image/avif" srcSet={sitePath("/images/hero/gafuri-gclass-editorial-mobile.avif")} />
          <source media="(max-width: 47.99rem)" type="image/webp" srcSet={sitePath("/images/hero/gafuri-gclass-editorial-mobile.webp")} />
          <source type="image/avif" srcSet={sitePath("/images/hero/gafuri-gclass-editorial-desktop.avif")} />
          <img
            src={sitePath("/images/hero/gafuri-gclass-editorial-desktop.webp")}
            alt="Mercedes-Benz G-Class matte-black në një studio automobilistike"
            width="2400"
            height="1350"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero-shade" />
        <div className="hero-grain" />
      </div>
      <div className="hero-rail" aria-hidden="true">
        <span>PEJË</span><span>42.65° N</span><span>20.29° E</span>
      </div>
      <div className="hero-copy shell">
        <div className="hero-brand-lockup">
          <Image className="hero-brand-crest" src={sitePath("/brand/gafuri-crest.svg")} alt="GAFURI Auto Dekor, since 1991" width="467" height="555" decoding="async" />
          <Image className="hero-brand-full" src={sitePath("/brand/gafuri-logo-light.svg")} alt="GAFURI Auto Dekor, since 1991" width="1169" height="816" decoding="async" />
        </div>
        <p className="eyebrow"><span>01</span> Transformim automobilistik</p>
        <h1 id="hero-title">Ktheje në<br /><em>diçka tjetër.</em></h1>
        <p className="hero-lede">Konvertime, pjesë dhe detaje që ndryshojnë pamjen e veturës.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#transformimi">Shiko transformimet <ArrowDownRight aria-hidden="true" /></a>
          <a className="button button-ghost" href="#kontakti">Na kontakto <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
