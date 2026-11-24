import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

const control =
  "w-full rounded-2xl border bg-white/70 px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-ink/35 focus:border-ink aria-[invalid=true]:border-ember";

export function Field({
  label,
  error,
  hint,
  className = "",
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  name: string;
}) {
  const id = input.id ?? `f-${input.name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink/70">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={`${control} border-ink/15`}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-ember">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink/45">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  options,
  className = "",
  ...select
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  name: string;
  options: string[];
}) {
  const id = select.id ?? `f-${select.name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink/70">
        {label}
      </label>
      <div className="relative">
        {/* Native select (keyboard + mobile pickers) with the browser chrome removed. */}
        <select id={id} className={`${control} cursor-pointer appearance-none border-ink/15 pr-11`} {...select}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink/45"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
