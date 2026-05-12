"use client";

import { useActionState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from "@/components/ui/section";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { siteConfig } from "@/content/site.config";
import { cn } from "@/lib/utils";

const initialState: ContactState = { ok: false, message: "" };

export function Contact() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const { business } = siteConfig;

  return (
    <Section id="contact" spacing="lg">
      <Container size="xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading as="h2">Let&apos;s talk.</SectionHeading>
            <SectionSubheading>
              Tell us a bit about your project. We&apos;ll get back to you within one
              business day with next steps or a quote.
            </SectionSubheading>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-medium">Email</div>
                  <a
                    href={`mailto:${business.email}`}
                    className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                  >
                    {business.email}
                  </a>
                </div>
              </li>
              {business.phone && (
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium">Phone</div>
                    <a
                      href={`tel:${business.phone}`}
                      className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                    >
                      {business.phone}
                    </a>
                  </div>
                </li>
              )}
              {business.address && (
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium">Office</div>
                    <address className="not-italic text-sm text-[hsl(var(--muted-foreground))]">
                      {business.address.street}
                      <br />
                      {business.address.city}, {business.address.region} {business.address.postalCode}
                    </address>
                  </div>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <form
              action={formAction}
              className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-7 sm:p-8"
              noValidate
            >
              {/* Honeypot: hidden from real users */}
              <div className="absolute h-0 w-0 overflow-hidden" aria-hidden>
                <label>
                  Company
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  error={state.fieldErrors?.name}
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  error={state.fieldErrors?.email}
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[hsl(var(--foreground))]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={state.fieldErrors?.message ? true : undefined}
                  className={cn(
                    "mt-1.5 block w-full rounded-lg border bg-[hsl(var(--background))] px-3.5 py-2.5 text-sm shadow-sm transition-colors placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]",
                    state.fieldErrors?.message
                      ? "border-[hsl(var(--destructive))]"
                      : "border-[hsl(var(--input))]",
                  )}
                  placeholder="Tell us a bit about your project..."
                />
                {state.fieldErrors?.message && (
                  <p className="mt-1.5 text-xs text-[hsl(var(--destructive))]">
                    {state.fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className={cn(
                    "text-sm",
                    state.ok
                      ? "text-[hsl(var(--primary))]"
                      : "text-[hsl(var(--destructive))]",
                  )}
                  aria-live="polite"
                >
                  {state.message}
                </p>
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[hsl(var(--primary))] px-6 text-sm font-medium text-[hsl(var(--primary-foreground))] shadow-sm transition-all hover:bg-[hsl(var(--primary)/0.9)] hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))] disabled:opacity-50 disabled:pointer-events-none"
                >
                  {pending ? "Sending..." : "Send message"}
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
};

function Field({ label, name, type = "text", required, autoComplete, error }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-[hsl(var(--foreground))]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        className={cn(
          "mt-1.5 block w-full rounded-lg border bg-[hsl(var(--background))] px-3.5 py-2.5 text-sm shadow-sm transition-colors placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]",
          error ? "border-[hsl(var(--destructive))]" : "border-[hsl(var(--input))]",
        )}
      />
      {error && (
        <p className="mt-1.5 text-xs text-[hsl(var(--destructive))]">{error}</p>
      )}
    </div>
  );
}
