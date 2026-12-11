import Link from "next/link";
import PersonnagePortrait from "./PersonnagePortrait";

export default function PersonnageCard({ nom, total }: { nom: string; total: number }) {
  const slug = encodeURIComponent(nom);
  return (
    <Link aria-label={nom} href={`/personnage/${slug}`} className="flex h-full min-w-0 flex-col items-center gap-2 rounded-sm border-2 border-secondary bg-[#FCEFD7] p-2 text-center transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
      <PersonnagePortrait
        nom={nom}
        sizes="(max-width: 288px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 25vw, (max-width: 1279px) 16.67vw, 192px"
        className="w-full"
      />
      <div className="w-full pb-1">
        <div className="flex min-h-[var(--name-height,2.5em)] items-center justify-center">
          <h2 className="font-body text-lg leading-tight [overflow-wrap:anywhere]">{nom}</h2>
        </div>
        <p className="text-sm text-muted">{total} {total === 1 ? "réplique" : "répliques"}</p>
      </div>
    </Link>
  );
}




