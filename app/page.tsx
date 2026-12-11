import { Suspense } from "react";
import LivreList from "@/components/LivreList";
import PersonnageList from "@/components/PersonnageList";

export default function Home() {
  return (
    <>
      <h1 className="mb-4 text-3xl">Liste des personnages de Kaamelott</h1>
      <p className="mb-6 text-lg">
        Cliquez sur un personnage pour découvrir ses répliques cultes.
      </p>
      <Suspense fallback={<p role="status">Chargement des personnages…</p>}>
        <PersonnageList limit={12} apercu />
      </Suspense>
      <section aria-labelledby="six-livres" className="mt-10 border-t border-secondary pt-8">
        <h2 id="six-livres" className="mb-4 text-2xl md:text-3xl">Les Six Livres</h2>
        <LivreList />
      </section>
    </>
  );
}
