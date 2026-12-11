import { connection } from "next/server";
import { getPersonnages } from "@/lib/personnages";
import PersonnageCartes from "./PersonnageCartes";

export default async function PersonnageList({ selection }: { selection: readonly string[] }) {
  await connection();
  const personnages = await getPersonnages().catch(() => []);
  const totaux = new Map(personnages.map(({ nom, total }) => [nom, total]));
  return <PersonnageCartes apercu personnages={selection.map((nom) => ({ nom, total: totaux.get(nom) }))} />;
}
