import { compteur } from "@/lib/compteur";
import type { Livre } from "@/lib/livres";
import IconeAccueil from "./IconeAccueil";
import LienAnticipe from "./LienAnticipe";

export default function LivreCard({
  livre,
  total,
  unite,
}: {
  livre: Livre;
  total?: number;
  unite: "épisode" | "réplique";
}) {
  const libelle = total === undefined ? "—" : compteur(total, unite);

  return (
    <LienAnticipe
      href={`/livre/${livre.numero}`}
      aria-label={unite === "réplique" ? livre.titre : undefined}
      className="flex h-full flex-col items-center justify-center gap-1 rounded-sm border border-secondary bg-panel p-4 text-center motion-safe:transition-colors hover:border-primary focus-visible:border-primary"
    >
      <IconeAccueil nom="livre" className="size-6 text-primary" />
      <h3 className="text-lg">{livre.titre}</h3>
      {(total !== undefined || unite === "réplique") && (
        <p className="text-sm text-muted">{libelle}</p>
      )}
    </LienAnticipe>
  );
}

