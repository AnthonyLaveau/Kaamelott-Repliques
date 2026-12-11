"use client";

import RetourLivres from "@/components/RetourLivres";

export default function ErreurFicheLivre({ retry }: { retry: () => void }) {
  return (
    <div className="space-y-4">
      <div role="alert">
        <h1 className="text-3xl">Fiche livre indisponible</h1>
        <p className="mt-2">Impossible de charger les répliques de ce livre.</p>
        <button
          type="button"
          className="mt-3 min-h-11 rounded-sm bg-primary px-4 py-2 text-panel"
          onClick={retry}
        >
          Réessayer
        </button>
      </div>
      <RetourLivres />
    </div>
  );
}
