import type { MenuItem } from "@/data/menu";

const tagStyles: Record<string, string> = {
  nou: "text-olive",
  popular: "text-terracotta",
  picant: "text-terracotta-deep",
  vegetarian: "text-olive",
};

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <article className="group grid grid-cols-[1fr_auto] items-baseline gap-6 py-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-serif text-lg font-medium text-ink">{item.name}</h3>
          {item.tags && item.tags.length > 0 && (
            <span className="flex flex-wrap gap-3 text-[0.72rem] uppercase tracking-[0.14em]">
              {item.tags.map((tag) => (
                <span key={tag} className={tagStyles[tag] ?? "text-ink-soft"}>
                  {tag}
                </span>
              ))}
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-soft">
            {item.description}
          </p>
        )}
      </div>
      <span className="font-serif text-lg text-ink tabular-nums whitespace-nowrap">
        {item.price}
        <span className="ml-1 text-xs italic text-ink-soft">lei</span>
      </span>
    </article>
  );
}
