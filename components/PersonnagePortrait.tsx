"use client";

import Image from "next/image";

// L’API ne fournit pas de portrait exploitable pour ces personnages.
const portraitsIndisponibles = new Set([
  "Breccan",
  "Edern",
  "Le Seigneur Jacca",
  "Les Jumelles du pêcheur",
  "Séfriane d'Aquitaine",
]);

export default function PersonnagePortrait({
  nom,
  sizes,
  className,
  eager = false,
  prioritaire = false,
  rond = false,
}: {
  nom: string | null;
  sizes: string;
  className: string;
  eager?: boolean;
  prioritaire?: boolean;
  rond?: boolean;
}) {
  const slug = nom === null || portraitsIndisponibles.has(nom) ? null : encodeURIComponent(nom);

  return (
    <div className={`border-2 border-secondary bg-background ${rond ? "rounded-full p-0.5" : "rounded-sm p-1"} ${className}`}>
      <div className={`relative flex aspect-square items-center justify-center overflow-hidden border border-primary bg-panel ${rond ? "rounded-full" : "rounded-sm"}`}>
        <svg aria-hidden="true" viewBox="0 0 64 64" className="w-1/2 fill-muted opacity-50">
          <circle cx="32" cy="21" r="11" />
          <path d="M10 56a22 22 0 0 1 44 0z" />
        </svg>
        {slug !== null && (
          <Image
            key={slug}
            fill
            sizes={sizes}
            src={`https://kaamelott.chaudie.re/api/personnage/${slug}/pic`}
            alt=""
            fetchPriority={prioritaire ? "high" : undefined}
            loading={eager || prioritaire ? "eager" : "lazy"}
            className="object-cover"
            ref={(img) => { if (img?.complete && !img.naturalWidth) img.hidden = true; }}
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        )}
      </div>
    </div>
  );
}
