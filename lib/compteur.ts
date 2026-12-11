export function compteur(total: number, mot: string) {
  return `${total} ${mot}${total === 1 ? "" : "s"}`;
}
