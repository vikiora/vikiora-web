import { NextResponse, type NextRequest } from "next/server";
import { contactSchema, MIN_FILL_TIME_MS, spamGuardSchema } from "@/lib/validation";
import { createRateLimiter } from "@/lib/rate-limit";
import { getDatabaseUrl } from "@/lib/env.server";
import { saveContactSubmission } from "@/lib/db";

export const runtime = "nodejs";

/** 5 submissions per IP per 10 minutes (best-effort, per instance). */
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const MAX_BODY_BYTES = 20_000;

type ErrorCode =
  | "INVALID_REQUEST"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "DB_NOT_CONFIGURED"
  | "STORAGE_FAILED";

function error(status: number, code: ErrorCode, message: string, extra: Record<string, unknown> = {}, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, code, message, ...extra }, { status, headers });
}

function clientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  // Same-origin check: browsers always send Origin on cross-site POSTs.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return error(403, "INVALID_REQUEST", "Cross-origin requests are not allowed.");
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return error(415, "INVALID_REQUEST", "Unsupported content type.");
  }

  const ip = clientIp(req);
  const rate = limiter(ip);
  if (!rate.allowed) {
    return error(
      429,
      "RATE_LIMITED",
      "Too many messages sent recently. Please try again later or email us directly.",
      {},
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return error(413, "INVALID_REQUEST", "Message is too large.");
    raw = JSON.parse(text);
  } catch {
    return error(400, "INVALID_REQUEST", "Invalid request body.");
  }

  const guard = spamGuardSchema.safeParse(raw);
  if (!guard.success) {
    // Honeypot filled or malformed — respond generically without saving anything.
    return error(400, "INVALID_REQUEST", "Your message could not be processed.");
  }
  if (Date.now() - guard.data.startedAt < MIN_FILL_TIME_MS) {
    return error(400, "INVALID_REQUEST", "Your message was submitted too quickly. Please try again.");
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return error(422, "VALIDATION_ERROR", "Please check the highlighted fields.", { fieldErrors });
  }

  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    // Honest failure: never pretend the message was saved.
    return error(
      503,
      "DB_NOT_CONFIGURED",
      "Our contact form isn't connected yet, so your message was not saved. Please email us directly.",
    );
  }

  try {
    const saved = await saveContactSubmission(databaseUrl, parsed.data, {
      ipAddress: ip,
      userAgent: req.headers.get("user-agent"),
    });

    return NextResponse.json({
      ok: true,
      id: saved.id,
      message: "Thank you — your message has been received.",
    });
  } catch (e) {
    console.error("Contact form storage error:", e instanceof Error ? e.message : "unknown");
    return error(502, "STORAGE_FAILED", "We couldn't save your message right now. Please email us directly.");
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, code: "INVALID_REQUEST", message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
