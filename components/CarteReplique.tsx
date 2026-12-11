import { titreLivre } from "@/lib/livres";
import type { Replique } from "@/lib/repliques";

import CadreReplique from "./CadreReplique";

import TexteReplique from "./TexteReplique";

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
