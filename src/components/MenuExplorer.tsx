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
      {/* Filtre pe categorii */}
      <div className="sticky top-16 z-30 -mx-5 mb-10 overflow-x-auto bg-cream/90 px-5 py-3 backdrop-blur">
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

      {/* Categorii + produse */}
      <div className="space-y-14">
        {visible.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-28">
            <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {category.title}
              </h2>
              {category.blurb && (
                <p className="hidden text-sm text-ink/50 sm:block">{category.blurb}</p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <MenuItemCard key={item.name} item={item} />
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
      className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "border-brand bg-brand text-ink"
          : "border-ink/15 bg-white text-ink/70 hover:border-brand hover:text-brand-dark"
      }`}
    >
      {label}
    </button>
  );
}
