"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "failed";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mvgreeod", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="form-wide">What are you building?<textarea name="message" rows={5} required /></label>
      <div className="form-foot">
        <button type="submit" className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
        <p role="status">
          {status === "sent" && "Sent. I’ll reply by email."}
          {status === "failed" && "That didn’t send. Please try again, or message me on LinkedIn or WhatsApp."}
        </p>
      </div>
    </form>
  );
}
