"use client";

import RetourPersonnages from "@/components/RetourPersonnages";

export default function ErreurFichePersonnage({ retry }: { retry: () => void }) {
  return (
    <div className="space-y-4">
      <div role="alert">
        <h1 className="text-3xl">Fiche indisponible</h1>
        <p className="mt-2">
          Impossible de charger les répliques de ce personnage.
        </p>
        <button
          type="button"
          className="mt-3 min-h-11 rounded-sm bg-primary px-4 py-2 text-panel"
          onClick={retry}
        >
          Réessayer
        </button>
      </div>
      <RetourPersonnages />
    </div>
  );
}
