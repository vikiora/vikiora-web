import { z } from "zod";

/**
 * Server-only environment access. Never import this module from a client
 * component — it reads secrets.
 */
const serverEnvSchema = z.object({
  DATABASE_URL: z.string().trim().optional(),
});

/** Returns the Postgres connection string, or `null` if it is not configured. */
export function getDatabaseUrl(): string | null {
  const env = serverEnvSchema.parse({
    DATABASE_URL: process.env.DATABASE_URL,
  });

  return env.DATABASE_URL || null;
}
