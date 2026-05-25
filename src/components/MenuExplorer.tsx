"use client";

import { useState } from "react";
import { menu, menuCategories } from "@/data/menu";
import { MenuItemCard } from "@/components/MenuCard";

export function MenuExplorer() {
  const [active, setActive] = useState<string>("toate");

  const visible =
    active === "toate" ? menu : menu.filter((c) => c.id === active);

  return (
    <div>
      {/* Filter strip — diner board */}
      <div className="sticky top-20 z-30 -mx-6 mb-12 overflow-x-auto border-y border-ink-mid bg-ink/95 px-6 py-3 backdrop-blur">
        <div className="flex gap-2">
          <FilterButton
            label="Toate"
            active={active === "toate"}
            onClick={() => setActive("toate")}
          />
          {menuCategories.map((c) => (
            <FilterButton
              key={c.id}
              label={c.title}
              active={active === c.id}
              onClick={() => setActive(c.id)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-20">
        {visible.map((category, catIdx) => (
          <section key={category.id} id={category.id} className="scroll-mt-32">
            <header className="mb-8 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-10 md:border-b md:border-ink-mid md:pb-6">
              <span className="mono text-xs text-neon">
                ◆ {String(catIdx + 1).padStart(2, "0")} / {menu.length}
              </span>
              <h2 className="display-huge text-[clamp(2.5rem,6vw,4.5rem)] text-cream">
                {category.title}
              </h2>
              {category.blurb && (
                <p className="max-w-sm text-sm leading-relaxed text-cream/55 md:text-right">
                  {category.blurb}
                </p>
              )}
            </header>
            <div>
              {category.items.map((item, i) => (
                <MenuItemCard key={item.name} item={item} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mono whitespace-nowrap border px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
        active
          ? "border-neon bg-neon text-ink"
          : "border-cream/15 bg-transparent text-cream/65 hover:border-cream/40 hover:text-cream"
      }`}
    >
      {label}
    </button>
  );
}
