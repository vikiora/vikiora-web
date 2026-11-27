import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80dvh] items-center overflow-hidden pt-[76px]">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative text-center">
        <p className="label-mono text-indigo-soft">Error 404 · Signal lost</p>
        <h1 className="mt-6 text-h1 font-semibold">
          This page has <span className="text-gradient-accent">drifted off the network.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lead text-fg-2">
          The page you are looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
