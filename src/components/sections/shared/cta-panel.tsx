import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { company } from "@/content/company";

interface CtaPanelProps {
  title?: ReactNode;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  id?: string;
}

/** Closing call-to-action panel used on the homepage and inner pages. */
export function CtaPanel({
  title = (
    <>
      Have an Idea? <span className="text-gradient">Let&apos;s Make It Happen.</span>
    </>
  ),
  description = "Whether you're exploring an idea, looking for a technology partner, or interested in building something new, we'd love to hear from you.",
  primary = { label: "Start a Conversation", href: "/contact" },
  secondary = { label: "Explore Our Solutions", href: "/solutions" },
  id = "cta-title",
}: CtaPanelProps) {
  return (
    <section aria-labelledby={id} className="relative py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <div className="border-gradient relative isolate overflow-hidden rounded-[2rem] bg-card px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute -top-1/2 left-1/2 size-[44rem] -translate-x-1/2 animate-aurora rounded-full bg-indigo/25 blur-[120px]" />
              <div className="absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-cyan/10 blur-[100px]" />
              <div className="bg-dots absolute inset-0 opacity-40 mask-radial" />
            </div>
            <p className="label-mono text-indigo-soft">Start here</p>
            <h2 id={id} className="mx-auto mt-6 max-w-3xl text-h2 font-semibold text-fg">
              {title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-fg-2">{description}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={primary.href} size="lg" arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} size="lg" variant="secondary">
                {secondary.label}
              </ButtonLink>
            </div>
            <a
              href={`mailto:${company.email}`}
              className="mt-8 inline-flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg"
            >
              <Mail className="size-4" aria-hidden="true" />
              or email {company.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
