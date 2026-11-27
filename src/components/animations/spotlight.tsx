"use client";

import { useCallback, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper that exposes the pointer position as CSS variables
 * (--mx / --my), powering the `.spotlight` radial highlight in CSS.
 * No re-renders: values are written directly to the element style.
 */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div onPointerMove={onMove} className={cn("spotlight", className)}>
      {children}
    </div>
  );
}
