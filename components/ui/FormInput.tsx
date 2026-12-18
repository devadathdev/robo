import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

interface BaseFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

const INPUT_BASE =
  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-ink shadow-sm transition placeholder:text-slate-400 focus:border-brand-teal focus:outline-none";

export function FormInput({
  label,
  id,
  error,
  hint,
  className = "",
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-brand-ink"
      >
        {label}
        {props.required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={`${INPUT_BASE} ${
          error ? "border-red-400" : "border-brand-border"
        } ${className}`}
        {...props}
      />
      {hint && !error ? (
        <p className="mt-1 text-xs text-brand-muted">{hint}</p>
      ) : null}
      {error ? <p className="mt-1 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}

export function FormTextarea({
  label,
  id,
  error,
  hint,
  className = "",
  ...props
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-brand-ink"
      >
        {label}
        {props.required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        className={`${INPUT_BASE} ${
          error ? "border-red-400" : "border-brand-border"
        } ${className}`}
        {...props}
      />
      {hint && !error ? (
        <p className="mt-1 text-xs text-brand-muted">{hint}</p>
      ) : null}
      {error ? <p className="mt-1 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}

export function FormSelect({
  label,
  id,
  error,
  children,
  className = "",
  ...props
}: BaseFieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-brand-ink"
      >
        {label}
        {props.required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        className={`${INPUT_BASE} ${
          error ? "border-red-400" : "border-brand-border"
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? <p className="mt-1 text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
