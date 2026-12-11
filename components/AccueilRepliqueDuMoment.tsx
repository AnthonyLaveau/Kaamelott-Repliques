import { repliqueDuMoment } from "@/lib/accueil";
import { titreLivre } from "@/lib/livres";
import CadreReplique from "./CadreReplique";

export default function AccueilRepliqueDuMoment() {
  const { texte, personnage, livre } = repliqueDuMoment;

  return (
    <CadreReplique interieur="gap-2 p-2 md:p-4">
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="font-body text-xs font-semibold tracking-wider text-[#775A19] uppercase">
          Réplique du moment
        </h2>
        <p className="text-xs text-muted">{personnage} · {titreLivre(livre)}</p>
      </header>
      <blockquote className="text-pretty italic md:text-lg">«&nbsp;{texte}&nbsp;»</blockquote>
    </CadreReplique>
  );
}

