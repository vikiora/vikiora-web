import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { company } from "@/content/company";
import { footerNav } from "@/content/navigation";
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons/social";

const socials = [
  { label: "LinkedIn", url: company.social.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", url: company.social.github, Icon: GitHubIcon },
  { label: "YouTube", url: company.social.youtube, Icon: YouTubeIcon },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-2/60">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-indigo/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-site relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" aria-label="Vikiora — go to homepage" className="inline-block rounded-xl">
              <Image
                src="/brand/vikiora-logo-stacked.png"
                alt="VIKIORA logo"
                width={1024}
                height={1024}
                sizes="144px"
                className="logo-feather-square size-36"
              />
            </Link>
            <p className="label-mono mt-2 text-indigo-soft">{company.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-fg-2">{company.footerDescription}</p>
            <a
              href={`mailto:${company.email}`}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-4 py-2 text-sm text-fg transition-colors hover:border-indigo-soft/50 hover:bg-white/[0.06]"
            >
              <Mail className="size-4 text-indigo-soft" aria-hidden="true" />
              {company.email}
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={`${group.title} links`}>
                <h2 className="label-mono text-muted">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-fg-2 transition-colors hover:text-fg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className="label-mono text-muted">Contact</h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={`mailto:${company.email}`} className="text-sm break-all text-fg-2 transition-colors hover:text-fg">
                    {company.email}
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="inline-flex items-center gap-1 text-sm text-fg-2 transition-colors hover:text-fg">
                    Contact form <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">© {company.copyrightYear} Vikiora. All rights reserved.</p>
          <ul className="flex items-center gap-2" aria-label="Social media">
            {socials.map(({ label, url, Icon }) => (
              <li key={label}>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Vikiora on ${label} (opens in a new tab)`}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-line text-fg-2 transition-colors hover:border-indigo-soft/50 hover:text-fg"
                  >
                    <Icon className="size-4" />
                  </a>
                ) : (
                  <span
                    title={`${label} profile coming soon`}
                    aria-label={`${label} profile coming soon`}
                    role="img"
                    className="inline-flex size-10 cursor-not-allowed items-center justify-center rounded-full border border-line text-fg-2/40"
                  >
                    <Icon className="size-4" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
