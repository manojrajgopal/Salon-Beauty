"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { treatments, experts } from "@/lib/data";
import { timeSlots } from "@/lib/data";
import { formatPrice, formatDuration, cn } from "@/lib/utils";

const STEPS = ["Service", "Expert", "Date", "Time", "Details", "Confirm"] as const;

interface Details {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

/** Next 14 available days (excludes today for realism). */
function upcomingDays(count = 14) {
  const days: { iso: string; day: string; date: string; month: string; weekday: number }[] = [];
  const now = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push({
      iso: d.toISOString().slice(0, 10),
      day: d.toLocaleDateString("en-GB", { weekday: "short" }),
      date: String(d.getDate()),
      month: d.toLocaleDateString("en-GB", { month: "short" }),
      weekday: d.getDay(),
    });
  }
  return days;
}

export default function BookingWizard() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [service, setService] = useState<string | null>(null);
  const [expert, setExpert] = useState<string | null>(null);

  // Prefill from ?service= / ?expert= / ?package= without suspending.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("service") ?? q.get("package");
    const e = q.get("expert");
    if (s && treatments.some((t) => t.slug === s)) setService(s);
    if (e && experts.some((x) => x.slug === e)) setExpert(e);
  }, []);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>({ name: "", email: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Details>>({});
  const [submitted, setSubmitted] = useState(false);

  const days = useMemo(() => upcomingDays(), []);
  const chosenService = treatments.find((t) => t.slug === service) ?? null;
  const eligibleExperts = chosenService
    ? experts.filter((e) => e.focus.includes(chosenService.category))
    : experts;
  const chosenExpert = experts.find((e) => e.slug === expert) ?? null;

  const canNext = () => {
    switch (step) {
      case 0:
        return !!service;
      case 1:
        return true; // "No preference" allowed
      case 2:
        return !!date;
      case 3:
        return !!time;
      case 4:
        return validateDetails();
      default:
        return true;
    }
  };

  function validateDetails() {
    const e: Partial<Details> = {};
    if (!details.name.trim()) e.name = "Please tell us your name";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(details.email)) e.email = "A valid email, please";
    if (details.phone.replace(/\D/g, "").length < 7) e.phone = "A contactable number, please";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const go = (next: number) => {
    if (next > step && !canNext()) return;
    setDir(next > step ? 1 : -1);
    setStep(Math.max(0, Math.min(STEPS.length - 1, next)));
  };

  const submit = () => {
    if (!validateDetails()) return;
    setSubmitted(true);
    setDir(1);
    setStep(STEPS.length - 1);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
      {/* Main flow */}
      <div>
        {/* Progress */}
        <div className="mb-12 flex flex-wrap items-center gap-x-2 gap-y-3">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <button
                onClick={() => i < step && go(i)}
                disabled={i > step}
                className={cn(
                  "flex items-center gap-2 text-sm transition-colors",
                  i === step ? "text-accent" : i < step ? "text-fg" : "text-subtle",
                  i < step && "cursor-pointer"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border text-xs",
                    i === step ? "border-accent bg-accent text-bg" : i < step ? "border-fg text-fg" : "border-fg/25"
                  )}
                >
                  {i < step ? "✓" : i + 1}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
              {i < STEPS.length - 1 && <span className="h-px w-4 bg-fg/20 sm:w-8" />}
            </div>
          ))}
        </div>

        <div className="min-h-[360px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* STEP 0 — Service */}
              {step === 0 && (
                <div>
                  <h2 className="mb-6 font-display text-3xl">Which experience?</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {treatments.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setService(t.slug)}
                        data-cursor="link"
                        className={cn(
                          "flex items-center justify-between gap-4 rounded-[3px] border p-4 text-left transition-all duration-300",
                          service === t.slug ? "border-accent bg-accent/[0.06]" : "border-fg/12 hover:border-fg/30"
                        )}
                      >
                        <span>
                          <span className="block font-display text-lg">{t.name}</span>
                          <span className="text-xs text-subtle">{formatDuration(t.duration)} · {t.category}</span>
                        </span>
                        <span className="font-display text-lg text-accent">{formatPrice(t.price)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1 — Expert */}
              {step === 1 && (
                <div>
                  <h2 className="mb-6 font-display text-3xl">With whom?</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      onClick={() => setExpert(null)}
                      className={cn(
                        "flex items-center gap-4 rounded-[3px] border p-4 text-left transition-all",
                        expert === null ? "border-accent bg-accent/[0.06]" : "border-fg/12 hover:border-fg/30"
                      )}
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-fg/20 text-accent">✦</span>
                      <span>
                        <span className="block font-display text-lg">No preference</span>
                        <span className="text-xs text-subtle">We'll match you perfectly</span>
                      </span>
                    </button>
                    {eligibleExperts.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => setExpert(e.slug)}
                        className={cn(
                          "flex items-center gap-4 rounded-[3px] border p-4 text-left transition-all",
                          expert === e.slug ? "border-accent bg-accent/[0.06]" : "border-fg/12 hover:border-fg/30"
                        )}
                      >
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-surface">
                          <Image src={e.image} alt={e.name} fill sizes="56px" className="object-cover" />
                        </span>
                        <span>
                          <span className="block font-display text-lg">{e.name}</span>
                          <span className="text-xs text-subtle">{e.specialty}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2 — Date */}
              {step === 2 && (
                <div>
                  <h2 className="mb-6 font-display text-3xl">Choose a day.</h2>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
                    {days.map((d) => {
                      const closed = d.weekday === 0; // Sunday by appointment only
                      return (
                        <button
                          key={d.iso}
                          disabled={closed}
                          onClick={() => setDate(d.iso)}
                          className={cn(
                            "flex flex-col items-center gap-1 rounded-[3px] border py-4 transition-all",
                            closed && "cursor-not-allowed opacity-30",
                            date === d.iso ? "border-accent bg-accent text-bg" : "border-fg/12 hover:border-fg/40"
                          )}
                        >
                          <span className="text-xs uppercase tracking-widest">{d.day}</span>
                          <span className="font-display text-2xl">{d.date}</span>
                          <span className="text-xs">{d.month}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3 — Time */}
              {step === 3 && (
                <div>
                  <h2 className="mb-6 font-display text-3xl">Pick a time.</h2>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {timeSlots.map((s) => (
                      <button
                        key={s.time}
                        disabled={!s.available}
                        onClick={() => setTime(s.time)}
                        className={cn(
                          "rounded-[3px] border py-4 font-display text-lg transition-all",
                          !s.available && "cursor-not-allowed opacity-30 line-through",
                          time === s.time ? "border-accent bg-accent text-bg" : "border-fg/12 hover:border-fg/40"
                        )}
                      >
                        {s.time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4 — Details */}
              {step === 4 && (
                <div>
                  <h2 className="mb-6 font-display text-3xl">Your details.</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      <input
                        value={details.name}
                        onChange={(e) => setDetails({ ...details, name: e.target.value })}
                        className="booking-input"
                        placeholder="Amara Sinclair"
                      />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        value={details.email}
                        onChange={(e) => setDetails({ ...details, email: e.target.value })}
                        className="booking-input"
                        placeholder="you@email.com"
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input
                        value={details.phone}
                        onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                        className="booking-input"
                        placeholder="+44 …"
                      />
                    </Field>
                    <Field label="Notes (optional)">
                      <input
                        value={details.notes}
                        onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                        className="booking-input"
                        placeholder="Allergies, preferences…"
                      />
                    </Field>
                  </div>
                </div>
              )}

              {/* STEP 5 — Confirmation */}
              {step === 5 && (
                <div className="flex flex-col items-center py-8 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-accent text-4xl text-bg"
                  >
                    ✦
                  </motion.div>
                  <h2 className="font-display text-4xl">You're booked.</h2>
                  <p className="mt-4 max-w-md text-muted">
                    A confirmation is on its way to {details.email || "your inbox"}. We
                    can't wait to welcome you to the house, {details.name.split(" ")[0] || "friend"}.
                  </p>
                  <p className="mt-6 font-mono text-sm text-subtle">
                    Reference · LUM-{(service ?? "XX").slice(0, 3).toUpperCase()}-{(time ?? "0000").replace(":", "")}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Nav */}
        {!submitted && (
          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={() => go(step - 1)}
              disabled={step === 0}
              className="text-sm uppercase tracking-widest2 text-muted transition-colors hover:text-fg disabled:opacity-0"
            >
              ← Back
            </button>
            {step < 4 && (
              <button
                onClick={() => go(step + 1)}
                disabled={!canNext()}
                data-cursor="link"
                className="rounded-full bg-fg px-8 py-3.5 text-sm uppercase tracking-widest2 text-bg transition-colors hover:bg-accent disabled:opacity-30"
              >
                Continue →
              </button>
            )}
            {step === 4 && (
              <button
                onClick={submit}
                data-cursor="booking"
                className="rounded-full bg-accent px-8 py-3.5 text-sm uppercase tracking-widest2 text-bg transition-colors hover:bg-fg"
              >
                Confirm booking ✦
              </button>
            )}
          </div>
        )}
      </div>

      {/* Summary rail */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[3px] border border-fg/12 bg-bg-elevated p-8">
          <p className="eyebrow mb-6">Your ritual</p>
          <dl className="flex flex-col gap-4">
            <SummaryRow label="Service" value={chosenService?.name ?? "—"} />
            <SummaryRow label="Expert" value={chosenExpert?.name ?? (expert === null && step > 0 ? "No preference" : "—")} />
            <SummaryRow label="Date" value={date ? new Date(date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : "—"} />
            <SummaryRow label="Time" value={time ?? "—"} />
            <SummaryRow label="Duration" value={chosenService ? formatDuration(chosenService.duration) : "—"} />
          </dl>
          <div className="mt-6 flex items-baseline justify-between border-t border-fg/10 pt-6">
            <span className="text-sm text-subtle">Total</span>
            <span className="font-display text-3xl text-accent">
              {chosenService ? formatPrice(chosenService.price) : "—"}
            </span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-subtle">
            No payment is taken now. A card may be requested to hold appointments
            with our senior team.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs uppercase tracking-widest2 text-subtle">{label}</span>
      {children}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-sm text-subtle">{label}</dt>
      <dd className="text-right text-sm font-medium text-fg">{value}</dd>
    </div>
  );
}
