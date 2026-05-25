import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Meniu",
  description: "Meniul complet: burgeri, grills, paste, salate, deserturi și meniu pentru copii.",
};

export default function MeniuPage() {
  return (
    <div className="bg-paper pb-24">
      {/* Masthead */}
      <section className="bg-paper pt-16 pb-12 md:pt-20">
        <div className="container-prose">
          <p className="eyebrow">Meniu complet</p>
          <h1 className="headline-large mt-4 text-[clamp(3rem,8vw,6rem)] text-ink">
            Lista
            <span className="headline-italic text-terracotta"> de azi.</span>
          </h1>
          <p className="lede mt-7 max-w-2xl prose-measure">
            Toate prețurile sunt în lei (RON). Alege o categorie pentru a filtra,
            sau parcurge toată lista. Restul, întreabă-l pe Andrei la bar.
          </p>
          <div className="rule mt-10" />
        </div>
      </section>

      <div className="container-prose">
        <MenuExplorer />
      </div>
    </div>
  );
}
