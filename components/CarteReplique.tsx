import { titreLivre, type Replique } from "@/lib/repliques";

const coins = [
  "top-1.5 left-1.5",
  "top-1.5 right-1.5 rotate-90",
  "right-1.5 bottom-1.5 rotate-180",
  "bottom-1.5 left-1.5 -rotate-90",
];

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
    <article className="relative flex h-full flex-col rounded-sm border-2 border-secondary bg-[#FCEFD7] p-4">
      {coins.map((position) => (
        <svg
          key={position}
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`pointer-events-none absolute size-3.5 text-primary md:size-4 ${position}`}
          fill="none"
        >
          <path d="M1 15V1H15" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="3.5" cy="3.5" r="1.5" className="fill-secondary" />
        </svg>
      ))}
      <div className="flex flex-1 flex-col justify-between gap-2 rounded-sm border border-primary bg-background p-2 md:gap-4 md:p-4">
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
      </div>
    </article>
  );
}
