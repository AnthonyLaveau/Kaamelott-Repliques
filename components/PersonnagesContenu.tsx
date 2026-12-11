import { lotPersonnages } from "@/lib/lots";
import { lirePage } from "@/lib/pagination";
import PersonnageListProgressive from "./PersonnageListProgressive";

export default async function PersonnagesContenu({ searchParams }: {
  searchParams: PageProps<"/personnage">["searchParams"];
}) {
  const page = lirePage((await searchParams).page);
  const lot = await lotPersonnages(page);
  return lot.elements.length
    ? <PersonnageListProgressive key={page} initial={lot} />
    : <p>Aucun personnage à afficher.</p>;
}
