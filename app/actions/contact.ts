"use server";

import { Resend } from "resend";
import { siteConfig } from "@/content/site.config";

export type ContactState = {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const honeypot = String(formData.get("company") ?? "");
  if (honeypot) {
    return { ok: true, message: "Thanks. We'll be in touch shortly." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Please tell us your name.";
  if (!email) fieldErrors.email = "We need your email to reply.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "That doesn't look like a valid email.";
  if (!message) fieldErrors.message = "Please include a short message.";
  else if (message.length < 10) fieldErrors.message = "A little more detail, please.";

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.business.email;

  if (!apiKey) {
    // Dev or preview without Resend configured: log and acknowledge.
    console.log("[contact] (no RESEND_API_KEY) would send:", { name, email, to, message });
    return {
      ok: true,
      message: "Thanks. We'll be in touch shortly. (Dev mode: email not sent.)",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const fromAddress = process.env.RESEND_FROM || `${siteConfig.shortName} <onboarding@resend.dev>`;
    const { error } = await resend.emails.send({
      from: fromAddress,
      to,
      replyTo: email,
      subject: `New contact form: ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("[contact] resend error:", error);
      return {
        ok: false,
        message: "We couldn't send your message. Please try again or email us directly.",
      };
    }

    return { ok: true, message: "Thanks. We'll be in touch shortly." };
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return {
      ok: false,
      message: "Something went wrong. Please try again or email us directly.",
    };
  }
}
