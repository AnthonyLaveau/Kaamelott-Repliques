import { getPersonnages } from "@/lib/personnages";
import { connection } from "next/server";
import ListeCartes from "./ListeCartes";
import PersonnageCard from "./PersonnageCard";

export default async function PersonnageList({
  limit,
  apercu = false,
}: {
  limit?: number;
  apercu?: boolean;
}) {
  await connection();
  const personnages = await getPersonnages();
  if (!personnages.length) return <p>Aucun personnage à afficher.</p>;
  return (
    <ListeCartes>
      {personnages.slice(0, limit).map(({ nom, total }) => (
        <li
          key={nom}
          className={`min-w-0 grow-0 shrink-0 basis-[calc((100%-1rem)/2)] ${apercu ? "md:basis-[calc((100%-2rem)/3)]" : "md:basis-[calc((100%-3rem)/3)]"} lg:basis-[calc((100%-5rem)/5)]`}
        >
          <PersonnageCard nom={nom} total={total} />
        </li>
      ))}
    </ListeCartes>
  );
}
