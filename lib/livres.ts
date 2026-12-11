const numerosRomains = ["I", "II", "III", "IV", "V", "VI"];

export type Livre = {
  numero: number;
  romain: string;
  titre: string;
};

export const livres: readonly Livre[] = numerosRomains.map((romain, index) => ({
  numero: index + 1,
  romain,
  titre: `Livre ${romain}`,
}));

export function lireLivre(saison: unknown): number | null {
  const libelle = typeof saison === "string"
    ? saison.trim().replace(/^livre\s+/i, "").toUpperCase()
    : saison;
  return livres.find(({ numero, romain }) =>
    libelle === romain || libelle === String(numero) || libelle === numero,
  )?.numero ?? null;
}

export function titreLivre(numero: number | null): string {
  return (numero === null ? undefined : livres[numero - 1]?.titre) ?? "Livre non renseigné";
}

