import { neon } from "@neondatabase/serverless";
import type { ContactData } from "@/lib/validation";

export interface ContactSubmissionMeta {
  ipAddress?: string | null;
  userAgent?: string | null;
}

export interface SavedContactSubmission {
  id: string;
  created_on: string;
}

/**
 * Persists a validated contact form submission into Lakebase Postgres (Neon).
 * Uses the HTTP serverless driver so it works natively on Cloudflare Workers.
 */
export async function saveContactSubmission(
  databaseUrl: string,
  data: ContactData,
  meta: ContactSubmissionMeta = {},
): Promise<SavedContactSubmission> {
  const sql = neon(databaseUrl);
  const ipAddress = meta.ipAddress && meta.ipAddress !== "unknown" ? meta.ipAddress.slice(0, 64) : null;
  const userAgent = meta.userAgent ? meta.userAgent.slice(0, 512) : null;

  const rows = (await sql`
    INSERT INTO contact_submissions (
      name,
      email,
      company,
      category,
      subject,
      message,
      ip_address,
      user_agent
    )
    VALUES (
      ${data.name},
      ${data.email},
      ${data.company},
      ${data.category},
      ${data.subject},
      ${data.message},
      ${ipAddress},
      ${userAgent}
    )
    RETURNING id, created_on
  `) as SavedContactSubmission[];

  return rows[0];
}
