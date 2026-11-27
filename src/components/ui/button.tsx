import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap " +
  "transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out-expo " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 select-none";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(110deg,#6366f1,#8b5cf6_55%,#6d7cf6)] bg-[length:180%_100%] bg-left " +
    "shadow-[0_8px_30px_-8px_rgba(99,102,241,0.65),inset_0_1px_0_rgba(255,255,255,0.22)] " +
    "hover:bg-right hover:shadow-[0_10px_40px_-6px_rgba(139,92,246,0.7),inset_0_1px_0_rgba(255,255,255,0.3)] " +
    "transition-[background-position,transform,box-shadow]",
  secondary:
    "text-fg bg-white/[0.03] border border-line-strong backdrop-blur-sm hover:bg-white/[0.07] hover:border-indigo-soft/50",
  ghost: "text-fg-2 hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5"
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** Inline text link with animated underline and arrow. */
export function TextLink({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "className" | "children"> & { className?: string; children: ReactNode }) {
  return (
    <Link
      className={cn(
        "group/tl inline-flex items-center gap-1.5 font-medium text-fg transition-colors hover:text-indigo-soft",
        className,
      )}
      {...props}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/tl:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/tl:translate-x-0.5" />
    </Link>
  );
}
