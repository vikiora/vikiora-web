"use client";

import dynamic from "next/dynamic";

/** Client-only, code-split loader for the canvas hero visual. */
export const NeuralSphereLazy = dynamic(() => import("@/components/visuals/neural-sphere"), {
  ssr: false,
  loading: () => null,
});
