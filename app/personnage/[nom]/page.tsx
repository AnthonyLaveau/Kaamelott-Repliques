import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CarteReplique from "@/components/CarteReplique";
import PersonnagePortrait from "@/components/PersonnagePortrait";
import {
  getRepliquesPersonnage,
  titreLivre,
  type Replique,
} from "@/lib/repliques";
import RetourPersonnages from "../../../components/RetourPersonnages";

type Props = PageProps<"/personnage/[nom]">;

async function nomPersonnage(params: Props["params"]) {
  const { nom } = await params;
  try {
    // Le paramètre peut rester encodé lors d’une navigation depuis le listing.
    return decodeURIComponent(nom);
  } catch {
    return nom;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nom = await nomPersonnage(params);
  return {
    title: `${nom} | Kaamelott Répliques`,
    description: `Retrouvez les répliques de ${nom} dans Kaamelott, classées par livre.`,
  };
}

function compteurRepliques(total: number) {
  return `${total} ${total === 1 ? "réplique" : "répliques"}`;
}

export default async function PersonnagePage({ params }: Props) {
  const nom = await nomPersonnage(params);
  const repliques = await getRepliquesPersonnage(nom);
  if (repliques === null) notFound();

  const parLivre = new Map<number | null, Replique[]>();
  for (const replique of repliques) {
    const groupe = parLivre.get(replique.livre);
    if (groupe) groupe.push(replique);
    else parLivre.set(replique.livre, [replique]);
  }
  const groupes = [...parLivre].sort(
    ([a], [b]) => (a ?? Infinity) - (b ?? Infinity),
  );
  const nombreLivres = parLivre.size - Number(parLivre.has(null));

  return (
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-col gap-4 border-b border-secondary pb-6 md:flex-row md:items-center md:justify-between md:gap-6 lg:pb-8">
        <div className="flex min-w-0 items-center gap-4 md:gap-6">
          <PersonnagePortrait
            nom={nom}
            sizes="(min-width: 1024px) 112px, (min-width: 768px) 96px, 80px"
            className="w-20 shrink-0 md:w-24 lg:w-28"
            eager
          />
          <div className="min-w-0">
            <h1 className="text-[2rem] leading-tight [overflow-wrap:anywhere] md:text-5xl">
              {nom}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {nombreLivres} {nombreLivres === 1 ? "livre" : "livres"} ·{" "}
              {compteurRepliques(repliques.length)}
            </p>
          </div>
        </div>
        <RetourPersonnages />
      </header>

      {repliques.length === 0 && (
        <p className="mt-6">Aucune réplique disponible pour ce personnage.</p>
      )}

      <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:gap-12">
        {groupes.map(([livre, citations]) => (
          <section
            key={livre ?? "sans-livre"}
            aria-labelledby={`livre-${livre ?? "inconnu"}`}
          >
            <header className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#D1C5AE] pb-2 lg:mb-6">
              <h2
                id={`livre-${livre ?? "inconnu"}`}
                className="flex min-w-0 items-center gap-2 text-xl leading-8 md:text-2xl"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-5 shrink-0 md:size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 6.5c-3-2.2-6.5-2.3-10-1v12.8c3.5-1.3 7-1.2 10 1 3-2.2 6.5-2.3 10-1V5.5c-3.5-1.3-7-1.2-10 1v12.8M5.2 9a7 7 0 0 1 3.6.4m-3.6 3.5a7 7 0 0 1 3.6.4m6.4-3.9a7 7 0 0 1 3.6-.4m-3.6 4.3a7 7 0 0 1 3.6-.4" />
                </svg>
                {titreLivre(livre)}
              </h2>
              <p className="text-sm text-muted">
                {compteurRepliques(citations.length)}
              </p>
            </header>
            <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
              {citations.map((replique, index) => (
                <li
                  key={index}
                  className="min-w-0 basis-full md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-1.5rem)/2)]"
                >
                  <CarteReplique replique={replique} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
