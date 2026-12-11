import { titreLivre, type Replique } from "@/lib/repliques";

import CadreReplique from "./CadreReplique";

function TexteReplique({ texte }: { texte: string }) {
  const coupure = 140;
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

export default function CarteReplique({ replique }: { replique: Replique }) {
  const { texte, personnage, episode, livre } = replique;

  return (
    <CadreReplique interieur="justify-between gap-2 p-2 md:gap-4 md:p-4">
      <div className="whitespace-pre-line text-pretty leading-relaxed italic [overflow-wrap:anywhere] md:text-lg">
        <TexteReplique texte={texte} />
      </div>
      <footer className="flex items-start justify-between gap-3 border-t border-secondary pt-2 [overflow-wrap:anywhere]">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[.05em] text-[#775A19] uppercase">
            {episode ? `Épisode : ${episode}` : "Épisode non renseigné"}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {personnage && (
              <>
                {personnage} <span aria-hidden="true">·</span>{" "}
              </>
            )}
            {titreLivre(livre)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 text-xl leading-4 font-bold text-primary"
        >
          ❞
        </span>
      </footer>
    </CadreReplique>
  );
}
