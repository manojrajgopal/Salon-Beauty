"use client";

import { useState } from "react";

const subjects = ["General enquiry", "Booking", "Bridal", "Membership", "Careers", "Press"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: subjects[0], message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) || !form.message.trim()) {
      setError("Please complete your name, a valid email and a message.");
      return;
    }
    setError("");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[3px] border border-accent/40 bg-accent/[0.05] p-12 text-center">
        <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-bg">✦</span>
        <h3 className="font-display text-3xl">Thank you, {form.name.split(" ")[0]}.</h3>
        <p className="mt-3 max-w-sm text-muted">
          Your message has reached the concierge. We'll reply within one working
          day — often much sooner.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest2 text-subtle">Name</span>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="Your name" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest2 text-subtle">Email</span>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="you@email.com" />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest2 text-subtle">Subject</span>
        <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="form-input">
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest2 text-subtle">Message</span>
        <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="form-input resize-none" placeholder="How can we help?" />
      </label>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button type="submit" data-cursor="link" className="self-start rounded-full bg-fg px-8 py-4 text-sm uppercase tracking-widest2 text-bg transition-colors hover:bg-accent">
        Send message
      </button>
    </form>
  );
}
