"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, LoaderCircle, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  contactLimits,
  contactSchema,
  projectCategories,
  type ContactData,
  type ContactInput,
  type ProjectCategory,
} from "@/lib/validation";
import { company } from "@/content/company";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "success"; message: string }
  | { state: "error"; message: string; code?: string };

const fieldBase =
  "w-full rounded-xl border bg-bg-2/70 px-4 text-[0.95rem] text-fg placeholder:text-muted transition-colors focus:outline-none focus-visible:outline-none focus:border-indigo-soft/70 focus:bg-bg-2 focus:ring-2 focus:ring-indigo/25";

function Field({
  id,
  label,
  optional,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-fg">
        <span>
          {label}
          {!optional && <span className="ml-0.5 text-indigo-soft" aria-hidden="true">*</span>}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
        {hint && !optional && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-[#fca5a5]">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ initialCategory }: { initialCategory?: ProjectCategory }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      subject: "",
      category: initialCategory ?? "general-enquiry",
      message: "",
    },
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  useEffect(() => {
    if (status.state !== "idle") statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (data: ContactData) => {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot, startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok: boolean; message?: string; code?: string; fieldErrors?: Record<string, string> }
        | null;

      if (res.ok && json?.ok) {
        setStatus({ state: "success", message: json.message ?? "Thank you — your message has been received." });
        reset();
        startedAt.current = Date.now();
        return;
      }
      if (json?.fieldErrors) {
        for (const [key, message] of Object.entries(json.fieldErrors)) {
          if (key in data) setError(key as keyof ContactInput, { message });
        }
      }
      setStatus({
        state: "error",
        code: json?.code,
        message: json?.message ?? "Something went wrong and your message was not sent.",
      });
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach the server, so your message was not sent. Please check your connection or email us directly.",
      });
    }
  };

  const describedBy = (name: keyof ContactInput) => (errors[name] ? `${name}-error` : undefined);

  if (status.state === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="surface flex flex-col items-center rounded-3xl p-10 text-center outline-none sm:p-14"
      >
        <span className="flex size-14 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-h3 font-semibold text-fg">Message received</h2>
        <p className="mt-3 max-w-md text-fg-2">
          {status.message} We&apos;ll read it personally and reply to the email address you provided.
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      noValidate
      aria-describedby="form-note"
      className="surface rounded-3xl p-6 sm:p-10"
    >
      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            maxLength={contactLimits.name}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={cn(fieldBase, "h-12", errors.name ? "border-[#f87171]/60" : "border-line-strong")}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={contactLimits.email}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={cn(fieldBase, "h-12", errors.email ? "border-[#f87171]/60" : "border-line-strong")}
            {...register("email")}
          />
        </Field>
        <Field id="company" label="Company name" optional error={errors.company?.message}>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            maxLength={contactLimits.company}
            aria-invalid={!!errors.company}
            aria-describedby={describedBy("company")}
            className={cn(fieldBase, "h-12", errors.company ? "border-[#f87171]/60" : "border-line-strong")}
            {...register("company")}
          />
        </Field>
        <Field id="category" label="Project category" error={errors.category?.message}>
          <select
            id="category"
            aria-invalid={!!errors.category}
            aria-describedby={describedBy("category")}
            className={cn(
              fieldBase,
              "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23a6b1c4%22 stroke-width=%221.6%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
              errors.category ? "border-[#f87171]/60" : "border-line-strong",
            )}
            {...register("category")}
          >
            {projectCategories.map((c) => (
              <option key={c.value} value={c.value} className="bg-bg-2">
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="subject" label="Subject" error={errors.subject?.message}>
            <input
              id="subject"
              type="text"
              maxLength={contactLimits.subject}
              aria-invalid={!!errors.subject}
              aria-describedby={describedBy("subject")}
              className={cn(fieldBase, "h-12", errors.subject ? "border-[#f87171]/60" : "border-line-strong")}
              {...register("subject")}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Message" hint={`${messageLength}/${contactLimits.message}`} error={errors.message?.message}>
            <textarea
              id="message"
              rows={6}
              maxLength={contactLimits.message}
              aria-invalid={!!errors.message}
              aria-describedby={describedBy("message")}
              placeholder="Tell us about your idea, project, or question…"
              className={cn(fieldBase, "min-h-40 resize-y py-3", errors.message ? "border-[#f87171]/60" : "border-line-strong")}
              {...register("message")}
            />
          </Field>
        </div>
      </div>

      {status.state === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-2xl border border-[#f87171]/30 bg-[#f87171]/[0.07] p-5 outline-none"
        >
          <p className="flex items-start gap-2.5 text-sm text-fg">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#fca5a5]" aria-hidden="true" />
            <span>{status.message}</span>
          </p>
          <a
            href={`mailto:${company.email}`}
            className="mt-3 ml-6.5 inline-flex items-center gap-2 text-sm font-medium text-indigo-soft underline-offset-4 hover:underline"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email {company.email}
          </a>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs leading-relaxed text-muted sm:max-w-xs">
          Fields marked * are required. We only use your details to respond to your enquiry. See our{" "}
          <Link href="/privacy-policy" className="text-fg-2 underline underline-offset-2 hover:text-fg">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
