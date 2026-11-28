import { z } from "zod";

/**
 * Server-only environment access. Never import this module from a client
 * component — it reads secrets.
 */
const serverEnvSchema = z.object({
  RESEND_API_KEY: z.string().trim().optional(),
  CONTACT_EMAIL: z.string().trim().optional(),
  CONTACT_FROM_EMAIL: z.string().trim().optional(),
});

export interface EmailConfig {
  apiKey: string;
  to: string;
  from: string;
}

/** Returns the email configuration, or `null` if it is incomplete. */
export function getEmailConfig(): EmailConfig | null {
  const env = serverEnvSchema.parse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  });

  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_FROM_EMAIL;
  const to = env.CONTACT_EMAIL || "vikiora.ai@gmail.com";

  if (!apiKey || !from) return null;
  return { apiKey, to, from };
}
