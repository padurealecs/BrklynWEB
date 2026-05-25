import type { MenuItem } from "@/data/menu";

const tagStyles: Record<string, string> = {
  nou: "border-mustard text-mustard",
  popular: "border-neon text-neon",
  picant: "border-brick text-brick",
  vegetarian: "border-success/60 text-success",
};

export function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <article className="group relative grid grid-cols-[auto_1fr_auto] items-baseline gap-5 border-b border-ink-mid py-5 transition-colors hover:border-neon/40">
      <span className="mono text-xs text-cream/30 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="display-xl text-xl text-cream group-hover:text-neon">
          {item.name}
        </h3>
        {item.description && (
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-cream/55">
            {item.description}
          </p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`mono inline-flex border px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.15em] ${
                  tagStyles[tag] ?? "border-cream/20 text-cream/50"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <span className="mono shrink-0 text-base font-medium text-mustard tabular-nums">
        {item.price}<span className="ml-1 text-xs text-cream/40">lei</span>
      </span>
    </article>
  );
}
