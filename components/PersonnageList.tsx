import { getPersonnages } from "@/lib/personnages";
import { connection } from "next/server";
import ListeCartes from "./ListeCartes";
import PersonnageCard from "./PersonnageCard";

export default async function PersonnageList({
  limit,
  apercu = false,
  selection,
}: {
  limit?: number;
  apercu?: boolean;
  selection?: readonly string[];
}) {
  await connection();
  const personnages = selection
    ? await getPersonnages().catch(() => null)
    : await getPersonnages();
  const totaux = new Map(personnages?.map(({ nom, total }) => [nom, total]));
  const noms = selection ?? personnages?.map(({ nom }) => nom) ?? [];

  if (!noms.length) return <p>Aucun personnage à afficher.</p>;

  const colonnes = apercu
    ? "md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-5rem)/6)]"
    : "md:basis-[calc((100%-3rem)/3)] lg:basis-[calc((100%-5rem)/5)]";

  return (
    <ListeCartes>
      {noms.slice(0, limit).map((nom) => (
        <li key={nom} className={`min-w-0 grow-0 shrink-0 basis-[calc((100%-1rem)/2)] ${colonnes}`}>
          <PersonnageCard nom={nom} total={totaux.get(nom)} apercu={apercu} />
        </li>
      ))}
    </ListeCartes>
  );
}

