import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CarteReplique from "@/components/CarteReplique";
import PersonnagePortrait from "@/components/PersonnagePortrait";
import { livres } from "@/lib/livres";
import { getRepliquesLivre, type Replique } from "@/lib/repliques";
import RetourLivres from "./RetourLivres";

type Props = PageProps<"/livre/[numero]">;

async function lireNumero(params: Props["params"]) {
  const { numero } = await params;
  return livres.find((livre) => String(livre.numero) === numero);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const livre = await lireNumero(params);
  if (!livre) return { title: "Livre introuvable | Kaamelott Répliques" };

  return {
    title: `${livre.titre} | Kaamelott Répliques`,
    description: `Retrouvez les répliques du ${livre.titre} de Kaamelott, regroupées par personnage.`,
  };
}

function compteur(total: number, mot: string) {
  return `${total} ${mot}${total === 1 ? "" : "s"}`;
}

export default async function LivrePage({ params }: Props) {
  const livre = await lireNumero(params);
  if (!livre) notFound();

  const repliques = await getRepliquesLivre(livre.numero);
  const parPersonnage = new Map<string | null, Replique[]>();
  for (const replique of repliques) {
    const groupe = parPersonnage.get(replique.personnage);
    if (groupe) groupe.push(replique);
    else parPersonnage.set(replique.personnage, [replique]);
  }

  const tri = new Intl.Collator("fr");
  const groupes = [...parPersonnage].sort(([a], [b]) => {
    if (a === null) return 1;
    if (b === null) return -1;
    return tri.compare(a, b);
  });
  const nombrePersonnages = groupes.length - Number(parPersonnage.has(null));

  return (
    <>
      <header className="flex flex-col gap-4 border-b border-secondary pb-8 md:flex-row md:items-end md:justify-between md:gap-6 lg:pb-12">
        <div className="space-y-2">
          <h1 className="text-[2rem] leading-tight md:text-5xl">{livre.titre}</h1>
          <p className="text-pretty lg:text-lg">Retrouvez les répliques de ce livre, regroupées par personnage.</p>
          <p className="text-xs font-semibold text-muted tabular-nums">
            {compteur(nombrePersonnages, "personnage")} · {compteur(repliques.length, "réplique")}
          </p>
        </div>
        <RetourLivres />
      </header>

      {groupes.length === 0 && <p className="py-8">Aucune réplique disponible pour ce livre.</p>}

      <div className="flex flex-col gap-8 py-8 lg:gap-12 lg:py-12">
        {groupes.map(([nom, citations], index) => (
          <section key={nom === null ? "sans-personnage" : `personnage-${nom}`} aria-labelledby={`personnage-${index}`}>
            <header className="mb-4 flex items-center gap-2 border-b border-[#D1C5AE] pb-2 md:gap-4 lg:mb-6">
              <PersonnagePortrait
                nom={nom}
                rond
                sizes="(min-width: 1024px) 64px, (min-width: 768px) 56px, 48px"
                className="w-12 shrink-0 md:w-14 lg:w-16"
              />
              <div className="min-w-0">
                <h2 id={`personnage-${index}`} className="text-xl [overflow-wrap:anywhere] md:text-2xl">
                  {nom ?? "Personnage non renseigné"}
                </h2>
                <p className="text-xs font-semibold text-muted">{compteur(citations.length, "réplique")}</p>
              </div>
            </header>
            <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
              {citations.map((replique, position) => (
                <li key={position} className="min-w-0 basis-full md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-1.5rem)/2)]">
                  <CarteReplique replique={replique} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

