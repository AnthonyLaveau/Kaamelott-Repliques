import { Suspense } from "react";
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
    </>
  );
}
