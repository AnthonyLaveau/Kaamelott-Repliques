import { titreLivre } from "@/lib/livres";
import type { Replique } from "@/lib/repliques";
import CadreReplique from "./CadreReplique";
import PersonnagePortrait from "./PersonnagePortrait";

export default function AccueilExtrait({ replique }: { replique: Replique }) {
  const { personnage, episode, livre, texte } = replique;

  return (
    <CadreReplique interieur="gap-4 p-4">
      <header className="flex items-center gap-2 border-b border-secondary pb-2">
        <PersonnagePortrait nom={personnage} rond sizes="44px" className="w-11 shrink-0" />
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h3 className="font-body font-semibold">{personnage ?? "Personnage non renseigné"}</h3>
          <p className="text-xs text-muted">{[titreLivre(livre), episode].filter(Boolean).join(" · ")}</p>
        </div>
      </header>
      <blockquote className="text-pretty italic [overflow-wrap:anywhere]">«&nbsp;{texte}&nbsp;»</blockquote>
    </CadreReplique>
  );
}

