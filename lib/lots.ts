import { cacheLife } from "next/cache";
import { getPersonnages } from "./personnages";
import { lireLot } from "./pagination";
import { getRepliquesLivre, getRepliquesPersonnage, type Replique } from "./repliques";

const collateur = new Intl.Collator("fr");

export async function lotPersonnages(page: number) {
  return lireLot(await getPersonnages(), page, 30);
}

export async function listePersonnage(nom: string) {
  "use cache";
  cacheLife("hours");

  const repliques = await getRepliquesPersonnage(nom);
  if (repliques === null) return null;
  const totaux = new Map<number | null, number>();
  for (const { livre } of repliques) totaux.set(livre, (totaux.get(livre) ?? 0) + 1);
  const titres = [...totaux.keys()].sort((a, b) => (a ?? Infinity) - (b ?? Infinity));
  const repliquesTriees = ranger(repliques, titres, (replique) => replique.livre);
  return { repliques: repliquesTriees, nombreLivres: titres.length - Number(totaux.has(null)) };
}

export async function listeLivre(numero: number) {
  "use cache";
  cacheLife("hours");

  const repliques = await getRepliquesLivre(numero);
  const noms = [...new Set(repliques.map(({ personnage }) => personnage))];
  noms.sort((a, b) => a === null ? 1 : b === null ? -1 : collateur.compare(a, b));
  return {
    repliques: ranger(repliques, noms, (replique) => replique.personnage),
    nombrePersonnages: noms.length - Number(noms.includes(null)),
  };
}

function ranger<T>(repliques: Replique[], groupes: T[], cle: (replique: Replique) => T) {
  const classes = new Map(groupes.map((groupe) => [groupe, [] as Replique[]]));
  for (const replique of repliques) classes.get(cle(replique))?.push(replique);
  return [...classes.values()].flatMap((groupe) =>
    groupe.map((replique) => ({ replique, totalGroupe: groupe.length })),
  );
}

export type RepliqueGroupee = ReturnType<typeof ranger>[number];

export function lotRepliques(repliques: RepliqueGroupee[], page: number) {
  return lireLot(repliques, page, 12);
}
