import Link from "next/link";

const destinations = {
  livre: { href: "/livre", libelle: "Tous les livres" },
  personnage: { href: "/personnage", libelle: "Tous les personnages" },
};

export default function RetourCatalogue({ catalogue }: { catalogue: keyof typeof destinations }) {
  const { href, libelle } = destinations[catalogue];

  return (
    <Link
      href={href}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm border border-primary bg-panel px-3 py-2 text-sm font-semibold text-primary hover:underline md:self-center"
    >
      <span aria-hidden="true">←</span> {libelle}
    </Link>
  );
}
