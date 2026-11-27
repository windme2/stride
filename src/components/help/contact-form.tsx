"use client";

import { useState, type FormEvent } from "react";
import { toast } from "@/lib/ui-store";
import { Field } from "../ui/field";
import { buttonClass } from "../ui/styles";
import { copy as t } from "@/lib/copy";

export function ContactForm() {
  const h = t.help;
  const [form, setForm] = useState({ name: "", email: "", order: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!form.name.trim()) err.name = t.common.required;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = t.common.invalidEmail;
    if (form.message.trim().length < 10) err.message = h.messageShort;
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
    toast(h.sentToast);
  };

  if (sent) {
    return (
      <div className="rounded-3xl bg-sand/60 p-8" role="status">
        <p className="font-display text-3xl uppercase">{h.thanks(form.name.split(" ")[0])}</p>
        <p className="mt-2 text-ink/65">{h.sentBody(form.email)}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label={h.name} name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
      <Field label={t.common.email} name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
      <Field className="sm:col-span-2" label={h.orderOptional} name="order" placeholder="STR-XXXXXXXX" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} />
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="mb-1.5 block text-xs font-semibold text-ink/70">{h.message}</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "f-message-err" : undefined}
          className="w-full rounded-2xl border border-ink/15 bg-white/70 px-4 py-3.5 text-sm outline-none focus:border-ink aria-[invalid=true]:border-ember"
        />
        {errors.message && <p id="f-message-err" className="mt-1.5 text-xs font-medium text-ember">{errors.message}</p>}
      </div>
      <button className={`${buttonClass.primary} sm:col-span-2 sm:justify-self-start`}>{h.send}</button>
    </form>
  );
}
