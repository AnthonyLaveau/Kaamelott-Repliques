import Link from "next/link";
import type { Livre } from "@/lib/livres";
import IconeAccueil from "./IconeAccueil";

export default function LivreCardAccueil({ livre, episodes }: { livre: Livre; episodes?: number }) {
  return (
    <Link
      href={`/livre/${livre.numero}`}
      className="flex h-full flex-col items-center justify-center gap-1 rounded-sm border border-secondary bg-panel p-4 text-center motion-safe:transition-colors hover:border-primary"
    >
      <IconeAccueil nom="livre" className="size-6 text-primary" />
      <h3 className="text-lg">{livre.titre}</h3>
      {episodes !== undefined && <p className="text-sm text-muted">{episodes} {episodes === 1 ? "épisode" : "épisodes"}</p>}
    </Link>
  );
}

