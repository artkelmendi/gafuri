"use client";

import { ChevronsLeftRight } from "lucide-react";
import { type CSSProperties, useState } from "react";

import { sitePath } from "@/lib/site";

export function BeforeAfterSlider() {
  const [value, setValue] = useState(52);
  const style = { "--comparison": `${value}%` } as CSSProperties;
  const setClampedValue = (next: number) => setValue(Math.min(100, Math.max(0, next)));

  return (
    <div className="comparison" style={style}>
      <div className="comparison-image comparison-before">
        <picture>
          <source media="(max-width: 47.99rem)" type="image/avif" srcSet={sitePath("/images/projects/eclass-before-mobile.avif")} />
          <source media="(max-width: 47.99rem)" type="image/webp" srcSet={sitePath("/images/projects/eclass-before-mobile.webp")} />
          <source type="image/avif" srcSet={sitePath("/images/projects/eclass-before-desktop.avif")} />
          <img src={sitePath("/images/projects/eclass-before-desktop.webp")} alt="Mercedes-Benz E-Class 2016 para konvertimit të përparmë" width="1440" height="810" loading="lazy" decoding="async" />
        </picture>
        <span>Para</span>
      </div>
      <div className="comparison-image comparison-after">
        <picture>
          <source media="(max-width: 47.99rem)" type="image/avif" srcSet={sitePath("/images/projects/eclass-after-mobile.avif")} />
          <source media="(max-width: 47.99rem)" type="image/webp" srcSet={sitePath("/images/projects/eclass-after-mobile.webp")} />
          <source type="image/avif" srcSet={sitePath("/images/projects/eclass-after-desktop.avif")} />
          <img src={sitePath("/images/projects/eclass-after-desktop.webp")} alt="I njëjti Mercedes-Benz E-Class pas konvertimit vizual të përparmë" width="1440" height="810" loading="lazy" decoding="async" />
        </picture>
        <span>Pas</span>
      </div>
      <input
        className="comparison-range"
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        onKeyDown={(event) => {
          let next: number | undefined;
          if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = value - 1;
          if (event.key === "ArrowRight" || event.key === "ArrowUp") next = value + 1;
          if (event.key === "PageDown") next = value - 10;
          if (event.key === "PageUp") next = value + 10;
          if (event.key === "Home") next = 0;
          if (event.key === "End") next = 100;
          if (next === undefined) return;
          event.preventDefault();
          setClampedValue(next);
        }}
        aria-label="Krahaso automjetin para dhe pas konvertimit"
        aria-valuetext={`Pozicioni i krahasimit: ${value}%`}
      />
      <div className="comparison-handle" aria-hidden="true"><ChevronsLeftRight /></div>
    </div>
  );
}
