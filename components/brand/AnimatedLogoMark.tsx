import { sitePath } from "@/lib/site";

const CREST_ASSET = sitePath("/brand/gafuri-crest.svg");

/**
 * Layered assembly of the restored identity. The clipped SVG image layers
 * point to the deterministic crest asset, while the three stripe paths and
 * frame use its exact restored coordinates. No substitute identity or
 * third-party automotive symbol is drawn here.
 */
export function AnimatedLogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`animated-logo-mark ${className}`}
      viewBox="0 0 467 555"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="intro-wordmark-clip">
          <rect x="17" y="17" width="434" height="58" />
        </clipPath>
        <clipPath id="intro-subtitle-clip">
          <rect x="17" y="87" width="434" height="29" />
        </clipPath>
        <clipPath id="intro-ground-clip">
          <rect x="17" y="400" width="218" height="140" />
        </clipPath>
        <clipPath id="intro-since-clip">
          <rect x="232" y="344" width="220" height="198" />
        </clipPath>
      </defs>

      <rect
        className="intro-frame-path"
        x="3.5"
        y="3.5"
        width="460"
        height="548"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
      />
      <rect
        className="intro-draw-frame"
        x="3.5"
        y="3.5"
        width="460"
        height="548"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
      />

      <g className="intro-stripes" fill="currentColor">
        <path className="intro-stripe" d="M259 123H375L234 205V139Z" />
        <path className="intro-stripe" d="M446 128V194L234 316V250Z" />
        <path className="intro-stripe" d="M446 239V305L234 428V362Z" />
      </g>

      <image
        className="intro-horse"
        href={sitePath("/brand/gafuri-horse.svg")}
        x="21"
        y="169"
        width="207"
        height="293"
      />
      <image
        className="intro-ground"
        href={CREST_ASSET}
        width="467"
        height="555"
        clipPath="url(#intro-ground-clip)"
      />
      <image
        className="intro-compact-wordmark"
        href={CREST_ASSET}
        width="467"
        height="555"
        clipPath="url(#intro-wordmark-clip)"
      />
      <image
        className="intro-subtitle"
        href={CREST_ASSET}
        width="467"
        height="555"
        clipPath="url(#intro-subtitle-clip)"
      />
      <image
        className="intro-since"
        href={CREST_ASSET}
        width="467"
        height="555"
        clipPath="url(#intro-since-clip)"
      />
    </svg>
  );
}
