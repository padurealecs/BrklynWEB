import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Meniu",
  description: "Meniul complet: burgeri, grills, paste, salate, deserturi și meniu pentru copii.",
};

export default function MeniuPage() {
  return (
    <div className="bg-ink pb-24">
      {/* Page header — diner board */}
      <section className="border-b border-ink-mid bg-ink py-20">
        <div className="container-wide">
          <p className="eyebrow flex items-center gap-3 text-neon">
            <span className="h-px w-8 bg-neon" />
            Meniu complet
          </p>
          <h1 className="display-huge mt-5 text-[clamp(3rem,9vw,7rem)] text-cream">
            Lista <span className="editorial normal-case tracking-normal text-mustard">de azi</span>.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/65">
            Toate prețurile sunt în lei (RON). Alege o categorie pentru a filtra,
            sau parcurge tot.
          </p>
        </div>
      </section>

      <div className="container-wide pt-14">
        <MenuExplorer />
      </div>
    </div>
  );
}
