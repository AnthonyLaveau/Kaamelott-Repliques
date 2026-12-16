import EnteteFicheLivre from "@/components/EnteteFicheLivre";
import RepliquesProgressives from "@/components/RepliquesProgressives";
import RetourEnHaut from "@/components/RetourEnHaut";
import { compteur } from "@/lib/compteur";
import { listeLivre, lotRepliques } from "@/lib/lots";
import { lirePage } from "@/lib/pagination";
import type { Livre } from "@/lib/livres";

export default async function LivreContenu({ livre, searchParams }: {
  livre: Livre;
  searchParams: PageProps<"/livre/[numero]">["searchParams"];
}) {
  const [params, { repliques, nombrePersonnages }] = await Promise.all([searchParams, listeLivre(livre.numero)]);
  const page = lirePage(params.page);
  const lot = lotRepliques(repliques, page);

  return (
    <>
      <EnteteFicheLivre titre={livre.titre} compteurs={compteur(nombrePersonnages, "personnage") + " · " + compteur(repliques.length, "réplique")} />

      {lot.elements.length ? (
        <div className="py-8 lg:py-12">
          <RepliquesProgressives key={JSON.stringify([livre.numero, page])} initial={lot} source={{ type: "livre", numero: livre.numero }} />
        </div>
      ) : <p className="py-8">Aucune réplique disponible pour ce livre.</p>}
      <RetourEnHaut />
    </>
  );
}
