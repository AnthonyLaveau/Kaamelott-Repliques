import { livres } from "./livres";

export async function lireNumero(params: PageProps<"/livre/[numero]">["params"]) {
  const { numero } = await params;
  return livres.find((livre) => String(livre.numero) === numero);
}

export async function nomPersonnage(params: PageProps<"/personnage/[nom]">["params"]) {
  const { nom } = await params;
  try {
    // Le paramètre peut rester encodé lors d’une navigation depuis le listing.
    return decodeURIComponent(nom);
  } catch {
    return nom;
  }
}
