import type { Metadata } from "next";
import { Globe, Mail, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/sections/shared/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { company } from "@/content/company";
import { isProjectCategory } from "@/lib/validation";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Have a project, an idea, or a question? Contact Vikiora by email or through our contact form to start a conversation.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category } = await searchParams;
  const initialCategory = isProjectCategory(category) ? category : undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s Build Something <span className="text-gradient">Meaningful.</span>
          </>
        }
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
        description={<p>Have a project, an idea, or a question? Connect with Vikiora and start a conversation.</p>}
      />

      <section aria-label="Contact options" className="py-16 sm:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="space-y-4">
            <a
              href={`mailto:${company.email}`}
              className="group surface flex items-start gap-5 rounded-3xl p-6 transition-colors hover:border-indigo-soft/40 sm:p-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="label-mono block text-fg-2">Email</span>
                <span className="mt-2 block text-lg font-semibold break-all text-fg group-hover:text-white">
                  {company.email}
                </span>
                <span className="mt-1 block text-sm text-fg-2">The most direct way to reach us.</span>
              </span>
            </a>
            <a
              href={company.url}
              className="group surface flex items-start gap-5 rounded-3xl p-6 transition-colors hover:border-indigo-soft/40 sm:p-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                <Globe className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="label-mono block text-fg-2">Website</span>
                <span className="mt-2 block text-lg font-semibold text-fg group-hover:text-white">
                  https://{company.displayUrl}/
                </span>
              </span>
            </a>
            <div className="surface rounded-3xl p-6 sm:p-8">
              <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                <MessageSquare className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-fg">What happens next?</h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-fg-2">
                <li className="flex gap-3">
                  <span className="font-mono text-indigo-soft">01</span> We read every message personally.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-indigo-soft">02</span> We reply by email to the address you provide.
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-indigo-soft">03</span> If there&apos;s a fit, we arrange a conversation
                  to explore your idea.
                </li>
              </ol>
            </div>
          </div>

          <ContactForm initialCategory={initialCategory} />
        </div>
      </section>
    </>
  );
}
