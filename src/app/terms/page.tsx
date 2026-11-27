import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/shared/legal-page";
import { company } from "@/content/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply to your use of the Vikiora website at vikiora.com.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Website usage",
    content: (
      <>
        <p>
          By accessing or using {company.displayUrl} (the &ldquo;Website&rdquo;), you agree to these Terms &amp;
          Conditions. If you do not agree, please do not use the Website.
        </p>
        <p>
          You agree to use the Website lawfully and not to attempt to disrupt it, gain unauthorised access to it, or
          use it to send spam or harmful content.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <p>
        Unless stated otherwise, the content of the Website — including text, articles, graphics, the VIKIORA name and
        logo — belongs to Vikiora. You may view and share links to the Website for personal, non-commercial purposes.
        You may not copy, reproduce, or reuse the logo or substantial content without prior written permission.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    content: (
      <p>
        The Website may contain links to third-party websites. We are not responsible for the content, policies, or
        practices of those websites, and a link does not imply endorsement.
      </p>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy of information",
    content: (
      <p>
        Content on the Website is provided for general information only. Descriptions of solutions and products reflect
        areas of focus and concepts in development; they are not offers and may change. Articles do not constitute
        professional advice. While we aim to keep information accurate, we make no guarantee that it is complete or
        current.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the fullest extent permitted by law, the Website is provided &ldquo;as is&rdquo; without warranties of any
        kind, and Vikiora is not liable for any loss or damage arising from your use of, or inability to use, the
        Website or reliance on its content. Nothing in these terms excludes liability that cannot be excluded by law.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to the website and these terms",
    content: (
      <p>
        We may update, change, or remove any part of the Website, and revise these terms, at any time. Continued use of
        the Website after changes means you accept the updated terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    content: <p>[Business and legal counsel to specify the governing law and jurisdiction.]</p>,
  },
  {
    id: "contact",
    title: "Contact details",
    content: (
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${company.email}`} className="text-indigo-soft underline underline-offset-2">
          {company.email}
        </a>
        . See also our{" "}
        <Link href="/privacy-policy" className="text-indigo-soft underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      name="Terms & Conditions"
      path="/terms"
      intro="The terms that apply when you use this website."
      lastUpdated="25 November 2026"
      sections={sections}
    />
  );
}
