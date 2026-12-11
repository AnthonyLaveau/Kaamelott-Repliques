import Link from "next/link";

export default function RetourPersonnages() {
  return (
    <Link
      href="/personnage"
      className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm border border-primary bg-panel px-3 py-2 text-sm font-semibold text-primary hover:underline md:self-center"
    >
      <span aria-hidden="true">←</span> Tous les personnages
    </Link>
  );
}
