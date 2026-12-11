export type Lot<T> = { elements: T[]; suivant: number | null };

export type PersonnageResume = { nom: string; total: number };

export type SourceLots =
  | { type: "personnages" }
  | { type: "personnage"; nom: string }
  | { type: "livre"; numero: number };

export function lirePage(page: string | string[] | null | undefined) {
  if (typeof page !== "string" || !/^[1-9]\d{0,8}$/.test(page)) return 1;
  return Number(page);
}

export function lireLot<T>(elements: T[], page: number, taille: number): Lot<T> {
  const debut = (page - 1) * taille;
  const fin = debut + taille;
  return {
    elements: elements.slice(debut, fin),
    suivant: fin < elements.length ? page + 1 : null,
  };
}

export function urlLot(source: SourceLots, page: number) {
  const params = new URLSearchParams({ type: source.type, page: String(page) });
  if (source.type === "personnage") params.set("nom", source.nom);
  if (source.type === "livre") params.set("numero", String(source.numero));
  return `/api/lots?${params}`;
}
