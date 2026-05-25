import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Meniu",
  description: "Meniul complet: burgeri, grills, paste, salate, deserturi și meniu pentru copii.",
};

export default function MeniuPage() {
  return (
    <div className="bg-cream py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Meniu"
          title="Meniul nostru"
          subtitle="Toate prețurile sunt în lei (RON). Alege o categorie pentru a filtra."
          center
        />
        <div className="mt-12">
          <MenuExplorer />
        </div>
      </div>
    </div>
  );
}
