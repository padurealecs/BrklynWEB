import type { MenuItem } from "@/data/menu";

const tagStyles: Record<string, string> = {
  nou: "bg-brand/15 text-brand-dark",
  popular: "bg-brick/15 text-brick",
  picant: "bg-red-100 text-red-700",
  vegetarian: "bg-green-100 text-green-700",
};

export function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="flex flex-col gap-2 rounded-2xl border border-ink/10 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-ink">{item.name}</h3>
        <span className="shrink-0 font-semibold text-brand-dark">{item.price} lei</span>
      </div>
      {item.description && (
        <p className="text-sm leading-relaxed text-ink/60">{item.description}</p>
      )}
      {item.tags && item.tags.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                tagStyles[tag] ?? "bg-ink/10 text-ink/70"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
