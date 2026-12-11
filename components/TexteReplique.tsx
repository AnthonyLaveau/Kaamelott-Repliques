export default function TexteReplique({ texte }: { texte: string }) {
  const coupure = 200;
  const debut = texte.slice(0, coupure);
  const espace = debut.search(/\s+\S*$/);
  const extrait = debut
    .slice(0, espace > coupure / 2 ? espace : coupure)
    .trimEnd();

  if (texte.length <= coupure) {
    return <blockquote>{`«\u00A0${texte}\u00A0»`}</blockquote>;
  }

  return (
    <details className="group flex flex-col">
      <summary className="order-last cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
        <span className="block group-open:hidden">{`«\u00A0${extrait}…\u00A0»`}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[.025em] text-primary not-italic">
          <span className="group-open:hidden">Voir plus</span>
          <span className="hidden group-open:inline">Voir moins</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-3 group-open:rotate-180"
            fill="none"
            stroke="currentColor"
          >
            <path d="m3 4.5 3 3 3-3" />
          </svg>
        </span>
      </summary>
      <blockquote>{`«\u00A0${texte}\u00A0»`}</blockquote>
    </details>
  );
}
