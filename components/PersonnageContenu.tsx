import { notFound } from "next/navigation";
import EnteteFichePersonnage from "@/components/EnteteFichePersonnage";
import RepliquesProgressives from "@/components/RepliquesProgressives";
import RetourEnHaut from "@/components/RetourEnHaut";
import { compteur } from "@/lib/compteur";
import { listePersonnage, lotRepliques } from "@/lib/lots";
import { lirePage } from "@/lib/pagination";

export default async function PersonnageContenu({ nom, searchParams }: {
  nom: string;
  searchParams: PageProps<"/personnage/[nom]">["searchParams"];
}) {
  const [params, liste] = await Promise.all([searchParams, listePersonnage(nom)]);
  const page = lirePage(params.page);
  if (!liste) notFound();
  const { repliques, nombreLivres } = liste;
  const lot = lotRepliques(repliques, page);

  return (
    <>
      <EnteteFichePersonnage nom={nom} compteurs={compteur(nombreLivres, "livre") + " · " + compteur(repliques.length, "réplique")} />

      {lot.elements.length ? (
        <div className="mt-8 lg:mt-12">
          <RepliquesProgressives key={JSON.stringify([nom, page])} initial={lot} source={{ type: "personnage", nom }} />
        </div>
      ) : <p className="mt-6">Aucune réplique disponible pour ce personnage.</p>}
      <RetourEnHaut />
    </>
  );
}
