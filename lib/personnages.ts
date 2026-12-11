import { cacheLife } from "next/cache";
import type { PersonnageResume } from "./pagination";
import { getToutesRepliques } from "./repliques";

export async function getPersonnages(): Promise<PersonnageResume[]> {
  "use cache";
  cacheLife("hours");

  const comptes = new Map<string, number>();
  for (const { personnage } of await getToutesRepliques()) {
    if (personnage) comptes.set(personnage, (comptes.get(personnage) ?? 0) + 1);
  }
  return [...comptes].map(([nom, total]) => ({ nom, total })).sort((a, b) =>
    a.nom.localeCompare(b.nom, "fr"),
  );
}
