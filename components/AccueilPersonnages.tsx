import { Suspense } from "react";
import PersonnageCartes from "./PersonnageCartes";
import { personnagesAccueil } from "@/lib/accueil";
import PersonnageList from "./PersonnageList";

export default function AccueilPersonnages() {
  return (
    <section id="personnages" aria-labelledby="titre-personnages" className="border-b border-secondary py-8 lg:py-12">
      <header className="mb-6 space-y-1 lg:mb-8">
        <p className="text-xs font-semibold tracking-widest text-[#775A19] uppercase">Par Personnage</p>
        <h2 id="titre-personnages" className="text-[1.625rem] md:text-4xl">Personnages</h2>
        <p className="text-sm text-muted md:hidden">Touchez un portrait pour retrouver ses répliques cultes.</p>
        <p className="hidden text-muted md:block">Choisissez un chevalier ou un notable pour explorer toutes ses répliques cultes.</p>
      </header>
      <Suspense fallback={<PersonnageCartes apercu attenteCompteur personnages={personnagesAccueil.map((nom) => ({ nom }))} />}>
        <PersonnageList selection={personnagesAccueil} />
      </Suspense>
    </section>
  );
}
