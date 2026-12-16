"use client";

import ErreurFiche from "@/components/ErreurFiche";
import RetourCatalogue from "@/components/RetourCatalogue";

export default function ErreurFichePersonnage({ retry }: { retry: () => void }) {
  return (
    <ErreurFiche
      titre="Fiche indisponible"
      message="Impossible de charger les répliques de ce personnage."
      retry={retry}
      retour={<RetourCatalogue catalogue="personnage" />}
    />
  );
}
