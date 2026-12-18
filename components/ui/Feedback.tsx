export function LoadingIndicator({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-8 text-sm text-brand-muted"
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-brand-teal border-t-transparent"
      />
      <span>{label}</span>
    </div>
  );
}

export function ErrorMessage({
  title = "Something went wrong",
  message,
}: {
  title?: string;
  message: string;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
    >
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-red-700">{message}</p>
    </div>
  );
}
