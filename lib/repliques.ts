import { cacheLife } from "next/cache";

const livresRomains = ["I", "II", "III", "IV", "V", "VI"];
const titresLivres = livresRomains.map((numero) => `Livre ${numero}`);

export type Replique = {
  texte: string;
  personnage: string | null;
  episode: string | null;
  livre: number | null;
};

function estObjet(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === "object" && valeur !== null && !Array.isArray(valeur);
}

function texteRenseigne(valeur: unknown): string | null {
  return typeof valeur === "string" ? valeur.trim() || null : null;
}

function lireLivre(saison: unknown): number | null {
  const libelle = texteRenseigne(saison)?.replace(/^livre\s+/i, "").toUpperCase();
  const indice = livresRomains.findIndex((romain, index) =>
    libelle === romain || libelle === String(index + 1),
  );
  return indice === -1 ? null : indice + 1;
}

export function titreLivre(livre: number | null): string {
  return livre === null ? "Livre non renseigné" : titresLivres[livre - 1];
}

export async function getRepliquesPersonnage(nom: string): Promise<Replique[] | null> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    `https://kaamelott.chaudie.re/api/all/personnage/${encodeURIComponent(nom)}`,
    { signal: AbortSignal.timeout(10_000) },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Impossible de charger les répliques.");

  const data: unknown = await response.json();
  if (estObjet(data) && data.status === 0 && data.code === 404) return null;
  if (!estObjet(data) || data.status !== 1 || !Array.isArray(data.citation)) {
    throw new Error("Réponse de l’API invalide.");
  }

  return (data.citation as unknown[]).map((item) => {
    if (!estObjet(item) || typeof item.citation !== "string" || !item.citation.trim()) {
      throw new Error("Réplique invalide.");
    }

    const infos = estObjet(item.infos) ? item.infos : null;
    return {
      texte: item.citation.trim(),
      personnage: texteRenseigne(infos?.personnage),
      episode: texteRenseigne(infos?.episode),
      livre: lireLivre(infos?.saison),
    };
  });
}
