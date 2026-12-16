import { cacheLife } from "next/cache";

import { livres, lireLivre } from "./livres";

export { titreLivre } from "./livres";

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

function validerRepliques(data: unknown): Replique[] {
  if (!estObjet(data) || data.status !== 1 || !Array.isArray(data.citation)) {
    throw new Error("Réponse de l’API invalide.");
  }

  const citations: unknown[] = data.citation;
  return citations.map((item) => {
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

export async function getToutesRepliques(): Promise<Replique[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch("https://kaamelott.chaudie.re/api/all", {
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("Impossible de charger les répliques.");

  const data: unknown = await response.json();
  return validerRepliques(data);
}

export async function getTotauxLivres(): Promise<Record<number, number>> {
  "use cache";
  cacheLife("hours");

  const totaux = Object.fromEntries(livres.map(({ numero }) => [numero, 0]));
  for (const { livre } of await getToutesRepliques()) {
    if (livre !== null) totaux[livre] += 1;
  }
  return totaux;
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
  if (estObjet(data) && data.status === 0) {
    if (data.code === 404 || (data.code === 400 && data.error === "Unknown character.")) {
      return null;
    }
  }
  return validerRepliques(data);
}

export async function getRepliquesLivre(numero: number): Promise<Replique[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`https://kaamelott.chaudie.re/api/all/livre/${numero}`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("Impossible de charger les répliques du livre.");

  const data: unknown = await response.json();
  return validerRepliques(data).map((replique) => {
    if (replique.livre !== null && replique.livre !== numero) {
      throw new Error("La réponse contient une réplique d’un autre livre.");
    }

    return { ...replique, livre: numero };
  });
}
