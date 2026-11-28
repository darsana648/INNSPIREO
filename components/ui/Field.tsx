import type { ReactNode } from "react";

/* Shared form presentation, so the three account forms stay consistent. */

export const controlClass =
  "w-full border-0 border-b border-rule/30 bg-transparent px-0 py-3.5 text-[0.95rem] text-white transition-colors duration-300 placeholder:text-body/40 focus:border-gold focus:outline-none";

export const labelClass =
  "block text-[0.64rem] tracking-[0.24em] text-gold uppercase";

type Common = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
};

function Wrap({
  id,
  label,
  error,
  required,
  hint,
  children,
}: Common & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? " *" : null}
      </label>
      {children}
      {hint && !error ? (
        <p className="mt-2 text-xs text-body/55">{hint}</p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-gold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Field({
  type = "text",
  placeholder,
  autoComplete,
  ...rest
}: Common & {
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <Wrap {...rest}>
      <input
        id={rest.id}
        name={rest.id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={controlClass}
        aria-invalid={Boolean(rest.error)}
        aria-describedby={rest.error ? `${rest.id}-error` : undefined}
      />
    </Wrap>
  );
}

export function TextArea({
  rows = 4,
  placeholder,
  ...rest
}: Common & { rows?: number; placeholder?: string }) {
  return (
    <Wrap {...rest}>
      <textarea
        id={rest.id}
        name={rest.id}
        rows={rows}
        placeholder={placeholder}
        className={`${controlClass} resize-y`}
        aria-invalid={Boolean(rest.error)}
        aria-describedby={rest.error ? `${rest.id}-error` : undefined}
      />
    </Wrap>
  );
}

export function Select({
  options,
  placeholder = "Select…",
  ...rest
}: Common & { options: readonly string[]; placeholder?: string }) {
  return (
    <Wrap {...rest}>
      <select
        id={rest.id}
        name={rest.id}
        defaultValue=""
        className={`${controlClass} [&>option]:bg-ground-deep [&>option]:text-white`}
        aria-invalid={Boolean(rest.error)}
        aria-describedby={rest.error ? `${rest.id}-error` : undefined}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function Check({
  id,
  label,
  error,
}: {
  id: string;
  label: ReactNode;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          name={id}
          type="checkbox"
          className="mt-1 size-4 shrink-0 appearance-none border border-rule/40 bg-transparent transition-colors duration-200 checked:border-gold checked:bg-gold focus-visible:outline-2 focus-visible:outline-rule"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span className="text-[0.85rem] leading-relaxed text-body/80">{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-gold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Standing note on every account form. There is no backend yet, and saying so
 * is better than a form that silently goes nowhere.
 */
export function BackendNote({ children }: { children: ReactNode }) {
  return (
    <p className="border border-rule/20 bg-ground-deep/60 p-4 text-[0.8rem] leading-relaxed text-body/70">
      {children}
    </p>
  );
}
