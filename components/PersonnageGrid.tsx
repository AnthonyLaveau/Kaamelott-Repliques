import { getPersonnages } from "@/lib/personnages";
import { connection } from "next/server";
import PersonnageList from "./PersonnageList";
import PersonnageCard from "./PersonnageCard";

export default async function PersonnageList({ limit }: { limit?: number }) {
  await connection();
  const personnages = await getPersonnages();
  if (!personnages.length) return <p>Aucun personnage à afficher.</p>;
  return (
    <PersonnageList>
      {personnages.slice(0, limit).map(({ nom, total }) => (
        <li key={nom} className="min-w-0">
          <PersonnageCard nom={nom} total={total} />
        </li>
      ))}
    </PersonnageList>
  );
}
