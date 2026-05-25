"use client";

import { useState } from "react";
import { menu, menuCategories } from "@/data/menu";
import { MenuItemRow } from "@/components/MenuCard";

export function MenuExplorer() {
  const [active, setActive] = useState<string>("toate");

  const visible =
    active === "toate" ? menu : menu.filter((c) => c.id === active);

  return (
    <div>
      {/* Filter, sticky strip */}
      <div className="sticky top-20 z-30 -mx-6 mb-14 border-y border-rule bg-paper/95 px-6 py-3 backdrop-blur">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <FilterPill
            label="Toate"
            active={active === "toate"}
            onClick={() => setActive("toate")}
          />
          {menuCategories.map((c) => (
            <FilterPill
              key={c.id}
              label={c.title}
              active={active === c.id}
              onClick={() => setActive(c.id)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-20">
        {visible.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-32">
            <header className="mb-3 grid items-end gap-2 md:grid-cols-[auto_1fr] md:gap-8">
              <h2 className="headline text-[clamp(2rem,4.5vw,3.25rem)] text-ink">
                {category.title}
              </h2>
              {category.blurb && (
                <p className="italic font-serif text-ink-soft md:text-right">
                  {category.blurb}
                </p>
              )}
            </header>
            <div className="rule-strong mb-3" />
            <div className="divide-y divide-rule">
              {category.items.map((item) => (
                <MenuItemRow key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function FilterPill({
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
      className={`relative whitespace-nowrap text-sm transition-colors ${
        active
          ? "text-terracotta font-medium"
          : "text-ink-soft hover:text-ink"
      }`}
    >
      {label}
      {active && (
        <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-terracotta" />
      )}
    </button>
  );
}
