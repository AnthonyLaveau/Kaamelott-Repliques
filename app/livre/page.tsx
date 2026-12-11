import type { Metadata } from "next";
import LivreList from "@/components/LivreList";
import { livres } from "@/lib/livres";

export const metadata: Metadata = {
  title: "Livres | Kaamelott Répliques",
  description: "Parcourez les six livres de Kaamelott et retrouvez les répliques classées par livre et par personnage.",
};

export default function LivresPage() {
  return (
    <>
      <header className="border-b border-secondary pb-8 lg:pb-12">
        <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between md:gap-4">
          <div className="space-y-1">
            <h1 className="text-[2rem] leading-tight md:text-5xl">Livres</h1>
            <p className="text-pretty lg:text-lg">Retrouvez les répliques cultes par livre et par personnage.</p>
          </div>
          <p className="shrink-0 text-xs font-semibold text-muted tabular-nums">{livres.length} livres</p>
        </div>
      </header>
      <section aria-labelledby="catalogue-livres" className="py-8 lg:py-12">
        <h2 id="catalogue-livres" className="sr-only">Les Six Livres</h2>
        <LivreList />
      </section>
    </>
  );
}

