"use client";

import { compteur } from "@/lib/compteur";
import type { RepliqueGroupee } from "@/lib/lots";
import { titreLivre } from "@/lib/livres";
import type { Lot, SourceLots } from "@/lib/pagination";
import { useListeProgressive } from "@/lib/useListeProgressive";
import CarteReplique from "./CarteReplique";
import IconeAccueil from "./IconeAccueil";
import PersonnagePortrait from "./PersonnagePortrait";
import SuiteListe from "./SuiteListe";

export default function RepliquesProgressives({ initial, source }: {
  initial: Lot<RepliqueGroupee>;
  source: Exclude<SourceLots, { type: "personnages" }>;
}) {
  const { liste, elements, ...suite } = useListeProgressive(initial, source);
  const parLivre = source.type === "personnage";
  const groupes = new Map<string | number | null, { total: number; indices: number[] }>();
  elements.forEach(({ replique, totalGroupe }, index) => {
    const cle = parLivre ? replique.livre : replique.personnage;
    const groupe = groupes.get(cle);
    if (groupe) groupe.indices.push(index);
    else groupes.set(cle, { total: totalGroupe, indices: [index] });
  });

  return (
    <>
      <div ref={liste} className="flex flex-col gap-8 lg:gap-12">
        {[...groupes].map(([cle, { total, indices }]) => {
          const id = `groupe-${indices[0]}`;
          const nom = typeof cle === "string" ? cle : null;
          return (
            <section key={cle ?? "inconnu"} aria-labelledby={id}>
              {parLivre ? (
                <header className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#D1C5AE] pb-2 lg:mb-6">
                  <h2 id={id} className="flex min-w-0 items-center gap-2 text-xl leading-8 md:text-2xl">
                    <IconeAccueil nom="livre" className="size-5 shrink-0 md:size-6" />
                    {titreLivre(typeof cle === "number" ? cle : null)}
                  </h2>
                  <p className="text-sm text-muted">{compteur(total, "réplique")}</p>
                </header>
              ) : (
                <header className="mb-4 flex items-center gap-2 border-b border-[#D1C5AE] pb-2 md:gap-4 lg:mb-6">
                  <PersonnagePortrait nom={nom} rond className="w-12 shrink-0 md:w-14 lg:w-16" sizes="(min-width: 1024px) 64px, (min-width: 768px) 56px, 48px" />
                  <div className="min-w-0">
                    <h2 id={id} className="text-xl [overflow-wrap:anywhere] md:text-2xl">{nom ?? "Personnage non renseigné"}</h2>
                    <p className="text-xs font-semibold text-muted">{compteur(total, "réplique")}</p>
                  </div>
                </header>
              )}
              <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
                {indices.map((index) => (
                  <li key={index} data-position={index} tabIndex={-1} className="min-w-0 basis-full md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-1.5rem)/2)]">
                    <CarteReplique replique={elements[index].replique} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <SuiteListe {...suite} />
    </>
  );
}
