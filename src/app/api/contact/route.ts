import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { categoryLabel, contactSchema, escapeHtml, MIN_FILL_TIME_MS, spamGuardSchema } from "@/lib/validation";
import { createRateLimiter } from "@/lib/rate-limit";
import { getEmailConfig } from "@/lib/env.server";

export const runtime = "nodejs";

/** 5 submissions per IP per 10 minutes (best-effort, per instance). */
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const MAX_BODY_BYTES = 20_000;

type ErrorCode =
  | "INVALID_REQUEST"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "EMAIL_NOT_CONFIGURED"
  | "DELIVERY_FAILED";

function error(status: number, code: ErrorCode, message: string, extra: Record<string, unknown> = {}, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, code, message, ...extra }, { status, headers });
}

function clientIp(req: NextRequest): string {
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

  const rate = limiter(clientIp(req));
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
    // Honeypot filled or malformed — respond generically without sending anything.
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

  const config = getEmailConfig();
  if (!config) {
    // Honest failure: never pretend the message was delivered.
    return error(
      503,
      "EMAIL_NOT_CONFIGURED",
      "Our contact form isn't connected to email yet, so your message was not sent. Please email us directly.",
    );
  }

  const data = parsed.data;
  const category = categoryLabel(data.category);
  const text = [
    `New enquiry from the Vikiora website`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "—"}`,
    `Category: ${category}`,
    `Subject: ${data.subject}`,
    ``,
    data.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0f172a">
      <h2 style="margin:0 0 16px">New enquiry from the Vikiora website</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td><strong>Company</strong></td><td>${escapeHtml(data.company || "—")}</td></tr>
        <tr><td><strong>Category</strong></td><td>${escapeHtml(category)}</td></tr>
        <tr><td><strong>Subject</strong></td><td>${escapeHtml(data.subject)}</td></tr>
      </table>
      <p style="white-space:pre-wrap;margin-top:16px">${escapeHtml(data.message)}</p>
    </div>`;

  try {
    const resend = new Resend(config.apiKey);
    const { error: sendError } = await resend.emails.send({
      from: config.from,
      to: [config.to],
      replyTo: data.email,
      subject: `[Vikiora] ${category}: ${data.subject}`.slice(0, 200),
      text,
      html,
    });
    if (sendError) {
      console.error("Contact form delivery failed:", sendError.name);
      return error(502, "DELIVERY_FAILED", "We couldn't deliver your message right now. Please email us directly.");
    }
  } catch (e) {
    console.error("Contact form delivery error:", e instanceof Error ? e.name : "unknown");
    return error(502, "DELIVERY_FAILED", "We couldn't deliver your message right now. Please email us directly.");
  }

  return NextResponse.json({ ok: true, message: "Thank you — your message has been sent." });
}

export function GET() {
  return NextResponse.json({ ok: false, code: "INVALID_REQUEST", message: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}
