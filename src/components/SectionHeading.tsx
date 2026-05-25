export function SectionHeading({
  eyebrow,
  title,
  italic,
  subtitle,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={`eyebrow ${light ? "text-clay" : ""}`}>{eyebrow}</p>
      )}
      <h2
        className={`headline mt-3 text-[clamp(2.25rem,5vw,3.75rem)] ${
          light ? "text-cream-on-clay" : "text-ink"
        }`}
      >
        {title}
        {italic && (
          <>
            {" "}
            <span className={`headline-italic ${light ? "text-clay" : "text-terracotta"}`}>{italic}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed prose-measure ${
          light ? "text-cream-on-clay/85" : "text-ink-soft"
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
