import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/shared/legal-page";
import { company } from "@/content/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Vikiora collects, uses, and protects information submitted through the vikiora.com website.",
  path: "/privacy-policy",
});

const email = <a href={`mailto:${company.email}`} className="text-indigo-soft underline underline-offset-2">{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <p>
        This Privacy Policy explains how Vikiora (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information when
        you visit {company.displayUrl} (the &ldquo;Website&rdquo;) or contact us. The Website is informational, does not
        require an account, and does not sell products or services online.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information you submit",
    content: (
      <>
        <p>When you use our contact form or email us, we receive the information you choose to provide, such as:</p>
        <ul>
          <li>your full name and email address;</li>
          <li>your company name (optional);</li>
          <li>the subject, project category, and content of your message.</li>
        </ul>
        <p>Please do not include sensitive personal information in your message.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How enquiries are used",
    content: (
      <>
        <p>We use the information you provide only to:</p>
        <ul>
          <li>read and respond to your enquiry;</li>
          <li>continue a conversation you have started with us;</li>
          <li>protect the Website against spam and abuse.</li>
        </ul>
        <p>We do not sell your personal information or use it for unrelated marketing without your consent.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    content: (
      <p>
        We keep enquiry emails only for as long as reasonably necessary to respond and to maintain a record of our
        correspondence, after which they are deleted. You may ask us to delete your correspondence at any time.
        [Business to confirm specific retention periods.]
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    content: (
      <p>
        The Website does not currently use advertising cookies or third-party analytics. Technical data such as IP
        addresses may be processed briefly by our hosting provider and by our contact form for security and rate
        limiting. If analytics or cookies are introduced in the future, this policy will be updated and, where required,
        consent will be requested.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    content: (
      <>
        <p>We rely on a small number of service providers to operate the Website:</p>
        <ul>
          <li>Vercel — website hosting and delivery;</li>
          <li>Resend — delivery of contact form messages to our inbox;</li>
          <li>our email provider — receiving and storing correspondence.</li>
        </ul>
        <p>
          These providers process data on our behalf under their own terms and privacy policies. Some may process data
          outside your country of residence.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security practices",
    content: (
      <p>
        The Website is served over HTTPS, form input is validated on the server, and access to enquiries is limited. No
        method of transmission or storage is completely secure, but we take reasonable measures to protect the
        information you share with us.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <p>
        Depending on where you live, you may have rights to access, correct, delete, or restrict the use of your
        personal information, and to object to certain processing. To exercise any of these rights, contact us at{" "}
        {email}. You may also have the right to complain to your local data protection authority.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above shows when it last changed.</p>,
  },
  {
    id: "contact",
    title: "Contact details",
    content: <p>For any privacy questions, email {email}.</p>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      name="Privacy Policy"
      path="/privacy-policy"
      intro="How we handle information submitted through this website."
      lastUpdated="25 November 2026"
      sections={sections}
    />
  );
}
