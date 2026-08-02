"use client";

import { type ReactNode, useEffect, useRef } from "react";

type RevealProps = {
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ as = "div", children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      element.dataset.visible = "true";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.visible = "true";
        observer.disconnect();
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const setRef = (element: HTMLDivElement | HTMLLIElement | null) => {
    ref.current = element;
  };
  const sharedProps = {
    className: `reveal ${className}`,
    style: { transitionDelay: `${delay}ms` },
  };

  if (as === "li") return <li ref={setRef} {...sharedProps}>{children}</li>;
  return <div ref={setRef} {...sharedProps}>{children}</div>;
}
