import { cacheLife } from "next/cache";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function getPersonnages() {
  "use cache";
  cacheLife("hours");
  const response = await fetch("https://kaamelott.chaudie.re/api/all");
  if (!response.ok) throw new Error("Impossible de charger les répliques.");
  const data: unknown = await response.json();
  if (!record(data) || data.status !== 1 || !Array.isArray(data.citation)) {
    throw new Error("Réponse de l’API invalide.");
  }
  const counts = new Map<string, number>();
  for (const citation of data.citation as unknown[]) {
    if (!record(citation) || !record(citation.infos))
      throw new Error("Citation invalide.");
    const nom = citation.infos.personnage;
    if (typeof nom !== "string" || !nom.trim())
      throw new Error("Nom de personnage invalide.");
    counts.set(nom, (counts.get(nom) ?? 0) + 1);
  }
  return Array.from(counts, ([nom, total]) => ({ nom, total })).sort((a, b) =>
    a.nom.localeCompare(b.nom, "fr"),
  );
}
