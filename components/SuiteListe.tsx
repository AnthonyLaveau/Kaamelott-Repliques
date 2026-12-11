export default function SuiteListe({ suivant, erreur, chargement, charger }: {
  suivant: number | null;
  erreur: boolean;
  chargement: boolean;
  charger: (manuel: boolean) => Promise<void>;
}) {
  if (suivant === null) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <a
        href={`?page=${suivant}`}
        className="inline-flex min-h-11 items-center rounded-sm border border-primary px-3 text-sm font-semibold text-primary hover:underline"
        aria-disabled={chargement || undefined}
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          void charger(true);
        }}
      >
        {erreur ? "Réessayer" : "Charger la suite"}
      </a>
      <p role="status" className={erreur ? "text-sm text-muted" : "sr-only"}>
        {erreur ? "La suite est indisponible." : chargement ? "Récupération des éléments suivants." : null}
      </p>
    </div>
  );
}
