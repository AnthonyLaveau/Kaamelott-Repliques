import { getPersonnages } from "@/lib/personnages";
import { connection } from "next/server";
import ListeCartes from "./ListeCartes";
import PersonnageCard from "./PersonnageCard";

export default async function PersonnageGrid({ limit }: { limit?: number }) {
  await connection();
  const personnages = await getPersonnages();
  if (!personnages.length) return <p>Aucun personnage à afficher.</p>;
  return (
    <ListeCartes>
      {personnages.slice(0, limit).map(({ nom, total }) => (
        <li key={nom} className="min-w-0">
          <PersonnageCard nom={nom} total={total} />
        </li>
      ))}
    </ListeCartes>
  );
}
