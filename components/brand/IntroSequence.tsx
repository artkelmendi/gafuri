"use client";

import Image from "next/image";
import gsap from "gsap";
import { useLayoutEffect, useRef, useState } from "react";
import { sitePath } from "@/lib/site";
import { AnimatedLogoMark } from "./AnimatedLogoMark";

const SESSION_KEY = "gafuri-intro-seen";

export function IntroSequence() {
  const scope = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let firstVisit = true;
    try {
      firstVisit = sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      firstVisit = true;
    }

    if (reduced) {
      delete document.documentElement.dataset.intro;
      const frame = window.requestAnimationFrame(() => setActive(false));
      return () => window.cancelAnimationFrame(frame);
    }

    document.documentElement.dataset.intro = "active";
    const context = gsap.context(() => {
      if (!firstVisit) {
        gsap.timeline({ onComplete: () => {
          delete document.documentElement.dataset.intro;
          setActive(false);
        } })
          .to(root, { opacity: 0, duration: 0.34, delay: 0.12, ease: "power2.out" });
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* session storage can be disabled */ }
          delete document.documentElement.dataset.intro;
          setActive(false);
        },
      });
      timeline
        .set(".intro-draw-frame", { strokeDasharray: 2100, strokeDashoffset: 2100 })
        .set(".intro-frame-path", { opacity: 0 })
        .to(".intro-draw-frame", { strokeDashoffset: 0, duration: 0.56, ease: "power2.inOut" })
        .fromTo(".intro-stripe", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.28, stagger: 0.07 }, "-=0.18")
        .fromTo(".intro-horse", { clipPath: "inset(100% 0 0 0)", opacity: 0 }, { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 0.46 }, "-=0.2")
        .fromTo(".intro-compact-wordmark", { clipPath: "inset(0 100% 0 0)", opacity: 0 }, { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 0.42 }, "-=0.25")
        .fromTo(".intro-wordmark", { clipPath: "inset(0 100% 0 0)", x: -10 }, { clipPath: "inset(0 0% 0 0)", x: 0, duration: 0.48 }, "-=0.33")
        .fromTo(".intro-subtitle", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26 }, "-=0.2")
        .fromTo(".intro-since", { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24 }, "-=0.1")
        .to(".intro-frame-path", { opacity: 1, duration: 0.08 }, "<")
        .to(".intro-draw-frame", { opacity: 0, duration: 0.08 }, "<")
        .to(".intro-lockup", { scale: 0.94, opacity: 0, duration: 0.34, delay: 0.12, ease: "power2.in" })
        .to(root, { opacity: 0, duration: 0.34, ease: "power2.out" }, "-=0.18");
    }, scope);

    return () => {
      delete document.documentElement.dataset.intro;
      context.revert();
    };
  }, []);

  if (!active) return null;

  return (
    <div className="intro-sequence" ref={scope} aria-hidden="true">
      <div className="intro-lockup">
        <div className="intro-frame">
          <AnimatedLogoMark className="intro-svg" />
        </div>
        <div className="intro-wordmark">
          <Image src={sitePath("/brand/gafuri-wordmark.svg")} alt="" width={1169} height={128} priority />
        </div>
      </div>
    </div>
  );
}
