import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Official VIKIORA logo (supplied artwork, unmodified).
 * Source: /public/brand/vikiora-brand.png (1200×469, original aspect ratio).
 * The `logo-feather` utility softly blends the artwork's own dark background
 * into the page; it never crops or recolours the mark or wordmark.
 */
export function Logo({
  className,
  preload = false,
  onClick,
}: {
  className?: string;
  preload?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Vikiora — go to homepage"
      className={cn("relative inline-flex shrink-0 items-center rounded-lg", className)}
    >
      <Image
        src="/brand/vikiora-brand.png"
        alt="VIKIORA — AI-Powered Digital Growth"
        width={1200}
        height={469}
        preload={preload}
        sizes="(min-width: 640px) 170px, 140px"
        className="logo-feather h-[54px] w-auto sm:h-[64px]"
      />
    </Link>
  );
}
