"use client";

export default function ErreurPersonnages({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="space-y-3">
      <h1 className="text-3xl">Les personnages</h1>
      <p>Impossible de charger la liste des personnages.</p>
      <button type="button" className="min-h-11 rounded-sm bg-primary px-4 py-2 text-panel" onClick={retry}>
        Réessayer
      </button>
    </div>
  );
}
