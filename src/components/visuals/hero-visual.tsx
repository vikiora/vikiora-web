import Image from "next/image";
import { NeuralSphereLazy } from "@/components/visuals/neural-sphere-lazy";

const satellites = [
  { label: "Intelligence", className: "left-1/2 top-[3%] -translate-x-1/2" },
  { label: "Software", className: "right-[0%] top-1/2 -translate-y-1/2" },
  { label: "Growth", className: "left-1/2 bottom-[3%] -translate-x-1/2" },
  { label: "Products", className: "left-[0%] top-1/2 -translate-y-1/2" },
];

/**
 * Hero composition: neural-sphere canvas orbiting the official VIKIORA
 * V symbol, with the four focus areas as orbital satellites.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(88vw,620px)]" aria-hidden="true">
      {/* Ambient light */}
      <div className="absolute inset-[12%] rounded-full bg-indigo/25 blur-[90px]" />
      <div className="absolute inset-[30%] translate-x-[10%] rounded-full bg-cyan/15 blur-[70px]" />

      {/* Orbit rings */}
      <svg viewBox="0 0 600 600" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <linearGradient id="ring-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="300" r="282" fill="none" stroke="url(#ring-a)" strokeWidth="1" />
        <circle cx="300" cy="18" r="3" fill="#a5b4fc" />
        <circle cx="582" cy="300" r="2" fill="#7dd3fc" />
      </svg>
      <svg viewBox="0 0 600 600" className="absolute inset-0 size-full animate-spin-slower">
        <circle
          cx="300"
          cy="300"
          r="250"
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <circle cx="300" cy="300" r="214" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
      </svg>

      {/* Neural field (client-only canvas) */}
      <div className="absolute inset-[6%] animate-fade [animation-delay:300ms]">
        <NeuralSphereLazy className="size-full" />
      </div>

      {/* Core — official V symbol, unmodified */}
      <div className="absolute inset-[33%] flex items-center justify-center">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.35),transparent_70%)] blur-xl" />
        <Image
          src="/brand/vikiora-symbol.png"
          alt=""
          width={1024}
          height={1024}
          preload
          sizes="(min-width: 1024px) 210px, 32vw"
          className="logo-feather-square relative size-full animate-fade rounded-full"
        />
      </div>

      {/* Satellites */}
      {satellites.map((s) => (
        <span
          key={s.label}
          className={`glass absolute rounded-full px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.16em] text-fg-2 uppercase sm:text-[0.68rem] ${s.className}`}
        >
          <span className="mr-1.5 inline-block size-1.5 animate-pulse-soft rounded-full bg-cyan align-middle" />
          {s.label}
        </span>
      ))}

      {/* HUD brackets */}
      <span className="absolute top-[9%] left-[9%] hidden h-6 w-6 border-t border-l border-line-strong sm:block" />
      <span className="absolute top-[9%] right-[9%] hidden h-6 w-6 border-t border-r border-line-strong sm:block" />
      <span className="absolute bottom-[9%] left-[9%] hidden h-6 w-6 border-b border-l border-line-strong sm:block" />
      <span className="absolute right-[9%] bottom-[9%] hidden h-6 w-6 border-r border-b border-line-strong sm:block" />
    </div>
  );
}
