import LienAnticipe from "./LienAnticipe";
import PersonnagePortrait from "./PersonnagePortrait";

export default function PersonnageCard({ nom, total, apercu = false, attenteCompteur = false, portraitPrioritaire = false }: { nom: string; total?: number; apercu?: boolean; attenteCompteur?: boolean; portraitPrioritaire?: boolean }) {
  const Titre = apercu ? "h3" : "h2";
  const slug = encodeURIComponent(nom);
  return (
    <LienAnticipe aria-label={nom} href={`/personnage/${slug}`} className={`flex h-full min-w-0 flex-col items-center gap-2 rounded-sm border-2 border-secondary p-2 text-center hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:transition-colors ${apercu ? "bg-panel" : "bg-[#FCEFD7]"}`}>
      <PersonnagePortrait
        nom={nom}
        prioritaire={portraitPrioritaire}
        sizes={apercu ? "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 16.67vw, 192px" : "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 20vw, 240px"}
        className="w-full"
      />
      <div className="w-full pb-1">
        <div className="flex min-h-[var(--name-height,2.5em)] items-center justify-center">
          <Titre className={`text-lg leading-tight [overflow-wrap:anywhere] ${apercu ? "" : "font-body"}`}>{nom}</Titre>
        </div>
        <p className="min-h-5 text-sm text-muted">{attenteCompteur ? null : total === undefined ? "Compteur indisponible" : `${total} ${total === 1 ? "réplique" : "répliques"}`}</p>
      </div>
    </LienAnticipe>
  );
}
