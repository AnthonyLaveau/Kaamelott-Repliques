"use client";

import ErreurFiche from "@/components/ErreurFiche";
import RetourCatalogue from "@/components/RetourCatalogue";

export default function ErreurFicheLivre({ retry }: { retry: () => void }) {
  return (
    <ErreurFiche
      titre="Fiche livre indisponible"
      message="Impossible de charger les répliques de ce livre."
      retry={retry}
      retour={<RetourCatalogue catalogue="livre" />}
    />
  );
}
