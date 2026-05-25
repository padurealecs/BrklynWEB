export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = true,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`eyebrow flex items-center gap-3 ${
            center ? "justify-center" : ""
          } text-neon`}
        >
          <span className="h-px w-8 bg-neon" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`display-xl mt-4 text-[clamp(2.25rem,5vw,3.75rem)] ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-cream/65" : "text-ink/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
