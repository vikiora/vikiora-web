import { z } from "zod";

export const projectCategories = [
  { value: "ai-solutions", label: "AI Solutions" },
  { value: "software-development", label: "Software Development" },
  { value: "digital-growth", label: "Digital Growth" },
  { value: "digital-products", label: "Digital Products" },
  { value: "collaboration", label: "Collaboration" },
  { value: "general-enquiry", label: "General Enquiry" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["value"];

const categoryValues = projectCategories.map((c) => c.value) as [ProjectCategory, ...ProjectCategory[]];

export const contactLimits = {
  name: 100,
  email: 254,
  company: 120,
  subject: 150,
  message: 5000,
  messageMin: 10,
} as const;

/** Strip ASCII control characters (except tab/newline) and trim. */
function clean(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

/** Single-line fields additionally collapse newlines (prevents header injection). */
function cleanLine(value: string): string {
  return clean(value).replace(/[\r\n]+/g, " ");
}

export const contactSchema = z.object({
  name: z
    .string()
    .transform(cleanLine)
    .pipe(z.string().min(1, "Please enter your name.").max(contactLimits.name, "Name is too long.")),
  email: z
    .string()
    .transform(cleanLine)
    .pipe(
      z
        .string()
        .min(1, "Please enter your email address.")
        .max(contactLimits.email, "Email address is too long.")
        .pipe(z.email("Please enter a valid email address.")),
    ),
  company: z
    .string()
    .transform(cleanLine)
    .pipe(z.string().max(contactLimits.company, "Company name is too long."))
    .optional()
    .default(""),
  subject: z
    .string()
    .transform(cleanLine)
    .pipe(z.string().min(1, "Please enter a subject.").max(contactLimits.subject, "Subject is too long.")),
  category: z.enum(categoryValues, { error: "Please choose a project category." }),
  message: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(1, "Please enter a message.")
        .min(contactLimits.messageMin, `Please write at least ${contactLimits.messageMin} characters.`)
        .max(contactLimits.message, `Please keep your message under ${contactLimits.message} characters.`),
    ),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Anti-spam fields sent alongside the form, validated separately. */
export const spamGuardSchema = z.object({
  /** Honeypot — must be empty. Real users never see this field. */
  website: z.string().max(0).optional().default(""),
  /** Timestamp (ms) when the form was rendered. */
  startedAt: z.number().int().nonnegative(),
});

export const MIN_FILL_TIME_MS = 2500;

export function categoryLabel(value: string): string {
  return projectCategories.find((c) => c.value === value)?.label ?? "General Enquiry";
}

export function isProjectCategory(value: unknown): value is ProjectCategory {
  return typeof value === "string" && (categoryValues as string[]).includes(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
