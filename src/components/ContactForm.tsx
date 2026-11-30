"use client";

import { useUi } from "@/i18n/LocaleProvider";
import { useState } from "react";
import type { FormEvent } from "react";
import { SITE } from "@/lib/site";

// The same endpoint as Just Play Cards and the other sites: the message is posted as JSON to a
// Google Apps Script web app, which delivers it to the site owner. There is no email field and
// the name is optional, so a visitor can write in without saying who they are. The payload keeps
// the same shape (email sent empty) so the script needs no change, and text/plain keeps the
// request "simple" so the browser sends no CORS preflight, which Apps Script doesn't answer.
// The sites share the endpoint, so each message starts with this site's name.
const ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycbwoBNvKufgsqqUFbvRt3ln8AezTS_HFUsJeYBhfIY3Bf-HUCGBRwM3igtAS-TLDEuR6eg/exec";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const t = useUi().contact;
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setStatus("submitting");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name: form.name.trim() || "Anonymous", email: "", message: `[${SITE.name}] ${form.message}` }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
      setForm({ name: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="contact-box contact-done" role="status">
        <p><strong>{t.sent}</strong></p>
        <p>{t.thanks}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="contact-box contact-form">
      <label>
        <span>{t.name} <small>{t.optional}</small></span>
        <input type="text" autoComplete="nickname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label>
        <span>{t.message}</span>
        <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </label>
      {status === "error" && <p role="alert" className="contact-error">{t.error}</p>}
      <button type="submit" disabled={status === "submitting"} className="btn btn-primary contact-send">
        {status === "submitting" ? t.sending : t.send}
      </button>
    </form>
  );
}
