"use client";

export default function ReessayerLivres() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <p role="status" className="text-sm text-muted">Les compteurs de répliques sont indisponibles.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="min-h-11 rounded-sm border border-primary bg-panel px-3 text-sm font-semibold text-primary hover:underline"
      >
        Réessayer
      </button>
    </div>
  );
}

