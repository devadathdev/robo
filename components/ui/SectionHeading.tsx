interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl";

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-brand-mint" : "text-brand-teal"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            dark ? "text-slate-300" : "text-brand-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
